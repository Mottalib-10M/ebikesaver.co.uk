/**
 * E-bike engine: Cycle to Work salary sacrifice, end-of-hire value, EAPC rules, commuting and charging costs.
 * Pure functions; every figure comes from data/params-2026.json (RECETTE §4).
 */
import { P } from './params';

export type Nation = 'ruk' | 'ecosse';
export type Pret = 'aucun' | 'plan1' | 'plan2' | 'plan4' | 'plan5';
export const NATION_NOM: Record<Nation, string> = { ruk: 'England, Wales or Northern Ireland', ecosse: 'Scotland' };
export const PRET_NOM: Record<Pret, string> = { aucun: 'No student loan', plan1: 'Plan 1', plan2: 'Plan 2', plan4: 'Plan 4 (Scotland)', plan5: 'Plan 5' };

const pos = (n: number) => Math.max(0, n);

/** Personal Allowance after the taper: £1 less for every £2 of income over £100,000. */
export function allocation(revenu: number): number {
  return pos(P.impot.pa - pos(revenu - P.impot.taperDebut) / 2);
}

/** Yearly income tax on employment income alone. */
export function impot(revenu: number, nation: Nation = 'ruk'): number {
  let reste = pos(revenu - allocation(revenu));
  const bandes = (nation === 'ecosse' ? P.impot.ecosse : P.impot.ruk) as Array<[number | null, number]>;
  let bas = 0, total = 0;
  for (const [haut, taux] of bandes) {
    const largeur = haut === null ? Infinity : haut - bas;
    const part = Math.min(reste, largeur);
    total += part * taux; reste -= part; bas = haut ?? bas;
    if (reste <= 0) break;
  }
  return total;
}

/** Employee Class 1 National Insurance (category A), on a yearly basis. */
export function ni(revenu: number): number {
  const N = P.ni;
  return (Math.min(revenu, N.uel) - Math.min(revenu, N.pt)) * N.taux + pos(revenu - N.uel) * N.tauxHaut;
}

/** Student loan and postgraduate loan repayments a year. */
export function pret(revenu: number, plan: Pret = 'aucun', pg = false): number {
  const L = P.pretEtudiant as Record<string, { seuil: number; taux: number }>;
  return (plan === 'aucun' ? 0 : pos(revenu - L[plan].seuil) * L[plan].taux) + (pg ? pos(revenu - L.pg.seuil) * L.pg.taux : 0);
}

export interface Deductions { impot: number; ni: number; pret: number; total: number }
export function deductions(revenu: number, nation: Nation = 'ruk', plan: Pret = 'aucun', pg = false): Deductions {
  const d = { impot: impot(revenu, nation), ni: ni(revenu), pret: pret(revenu, plan, pg) };
  return { ...d, total: d.impot + d.ni + d.pret };
}

/** HMRC acceptable value at the end of the hire (EIM21667a), as a share of the original price including VAT. */
export function tauxRachat(prix: number, mois: number): number {
  const R = P.c2w.rachat;
  const col = prix < 500 ? R.moins500 : R.plus500;
  let t = col[0];
  for (let i = 0; i < R.ages.length; i++) if (mois >= R.ages[i]) t = col[i];
  return t;
}

export interface C2W {
  sacrificeAn: number; annees: number; mensuel: number;
  economie: number; ecoImpot: number; ecoNi: number; ecoPret: number;
  net: number; frais: number; final: number; pct: number; pctFinal: number;
  employeur: number; netMensuel: number;
}
/**
 * Cycle to Work through salary sacrifice. The price is sacrificed in equal parts over the hire; each year of hire
 * saves the tax, NI and loan repayment on that year's part, at today's rates (shortcut: a hire that straddles two
 * tax years is counted with this year's rates on both sides; thresholds are frozen until 2031, Scottish bands may move).
 * `rachatMois` : age of the bike when you buy it (0 = you hand it back or keep hiring it, no fee).
 */
export function c2w(o: { prix: number; salaire: number; nation?: Nation; pret?: Pret; pg?: boolean; duree?: number; rachatMois?: number }): C2W {
  const { prix, salaire, nation = 'ruk', pret: plan = 'aucun', pg = false, duree = 12, rachatMois = 0 } = o;
  const annees = Math.max(1, duree) / 12;
  const sacrificeAn = Math.min(prix / annees, salaire);
  const avant = deductions(salaire, nation, plan, pg), apres = deductions(salaire - sacrificeAn, nation, plan, pg);
  const ecoImpot = (avant.impot - apres.impot) * annees, ecoNi = (avant.ni - apres.ni) * annees, ecoPret = (avant.pret - apres.pret) * annees;
  const economie = ecoImpot + ecoNi + ecoPret;
  const net = prix - economie;
  const frais = rachatMois > 0 ? prix * tauxRachat(prix, rachatMois) : 0;
  const final = net + frais;
  const sEmpl = Math.min(sacrificeAn, pos(salaire - P.ni.st)) * P.ni.employeur * annees;
  return { sacrificeAn, annees, mensuel: prix / Math.max(1, duree), economie, ecoImpot, ecoNi, ecoPret, net, frais, final, pct: prix ? economie / prix : 0, pctFinal: prix ? 1 - final / prix : 0, employeur: sEmpl, netMensuel: net / Math.max(1, duree) };
}

/** Highest bike price whose net cost (after the tax saving, before any fee) fits a budget. */
export function prixMax(budgetNet: number, o: { salaire: number; nation?: Nation; pret?: Pret; duree?: number }): number {
  let bas = 0, haut = Math.max(budgetNet * 3, 1);
  for (let i = 0; i < 60; i++) { const m = (bas + haut) / 2; if (c2w({ ...o, prix: m }).net <= budgetNet) bas = m; else haut = m; }
  return Math.floor(bas);
}

/** Minimum wage check: pay per hour left after the sacrifice, against the rate for the age band. */
export type Bande = 'a21' | 'a18' | 'a16' | 'apprenti';
export function plancher(o: { salaire: number; mensuel: number; heures: number; bande?: Bande; futur?: boolean }) {
  const S = o.futur ? P.smic.prochain : P.smic;
  const taux = S[o.bande ?? 'a21'];
  const heuresAn = o.heures * 52;
  const horaire = heuresAn ? (o.salaire - o.mensuel * 12) / heuresAn : 0;
  const maxMensuel = pos((o.salaire - taux * heuresAn) / 12);
  return { taux, horaire, ok: horaire >= taux, maxMensuel };
}

/** What is still owed when a hire stops early (bike stolen, or you leave the job). */
export function reste(o: { prix: number; duree: number; mois: number; salaire: number; nation?: Nation; pret?: Pret }) {
  const r = c2w({ prix: o.prix, salaire: o.salaire, nation: o.nation, pret: o.pret, duree: o.duree });
  const moisRestants = pos(o.duree - o.mois);
  const brut = r.mensuel * moisRestants;
  return { moisRestants, brut, siPrelevement: brut * (1 - r.pct), pct: r.pct };
}

/** EAPC test (Electrically Assisted Pedal Cycles Regulations 1983 as amended in 2015). */
export type Accel = 'aucun' | 'marche' | 'complet';
export type Statut = 'eapc' | 'approbation' | 'moteur';
export function verifEapc(o: { watts: number; mph: number; pedales: boolean; accel: Accel; approuve?: boolean; horsRoute?: boolean; age: number }) {
  const E = P.eapc;
  const raisons: string[] = [];
  if (!o.pedales) raisons.push('it has no pedals that can propel it');
  if (o.watts > E.watts) raisons.push(`its motor is rated above ${E.watts} W`);
  if (o.mph > E.mph) raisons.push(`the motor still helps above ${E.mph} mph`);
  if (o.horsRoute) raisons.push('it has an "off-road" mode that lifts the speed limit');
  const statut: Statut = raisons.length ? 'moteur' : o.accel === 'complet' && !o.approuve ? 'approbation' : 'eapc';
  if (o.accel === 'complet' && !o.approuve) raisons.push('its throttle drives it without pedalling, and it is not type approved');
  return { statut, raisons, ageOk: o.age >= E.age };
}

/** Commute: car fuel and parking against the e-bike's electricity, over a working year. */
export const SEMAINES = 52 - 5.6;
export const penceMileVoiture = (pLitre: number, mpg: number) => (mpg > 0 ? (pLitre * P.carburant.litresGallon) / mpg : 0);
export function trajet(o: { distance: number; jours: number; mpg: number; pLitre: number; parking: number; whMile: number; elecP?: number; billet?: number; mode?: 'voiture' | 'transport' }) {
  const miles = o.distance * 2 * o.jours * SEMAINES;
  const voiture = (miles * penceMileVoiture(o.pLitre, o.mpg)) / 100 + o.parking * o.jours * SEMAINES;
  const transport = (o.billet ?? 0) * SEMAINES;
  const velo = (miles * o.whMile / 1000) * (o.elecP ?? P.energie.elec) / 100;
  const avant = o.mode === 'transport' ? transport : voiture;
  return { miles, voiture, transport, velo, economie: avant - velo };
}

/** Cost of one full charge, in pence. */
export const coutCharge = (wh: number, elecP = P.energie.elec) => (wh / 1000) * elecP;
/** Monthly payment of a loan from its APR (effective yearly rate). */
export function mensualite(montant: number, mois: number, apr: number): number {
  const r = (1 + apr / 100) ** (1 / 12) - 1;
  return mois <= 0 ? 0 : r === 0 ? montant / mois : (montant * r) / (1 - (1 + r) ** -mois);
}

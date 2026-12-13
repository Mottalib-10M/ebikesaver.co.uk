/** Tables and short phrases built from the engine: every figure on a page comes through here or through h.gbp / h.num. */
import type { Helpers } from './guide-types';
import type { Nation, Pret } from './engine/velo';
import { VELOS_BRUTS, prixVu, nomVelo, coutC2W, type Categorie, type Velo } from './velos';

export const EX = (h: Helpers) => h.P.exemple.valeurs;
/** The example case run through the engine. */
export const exC2W = (h: Helpers, prix = EX(h).prix) => h.M.c2w({ prix, salaire: EX(h).salaire });

/** What a bike costs at several salaries, for one nation. */
export function tableSalaires(h: Helpers, prix: number, caption: string, nation: Nation = 'ruk', pret: Pret = 'aucun', salaires = [22000, 32000, 45000, 60000, 110000, 140000]) {
  return h.table(['Salary', 'Saving', 'Share of the price', 'You pay'], salaires.map((s) => { const r = h.M.c2w({ prix, salaire: s, nation, pret }); return [h.gbp(s), h.gbp(r.economie), h.pc(r.pct), h.gbp(r.net)]; }), caption, ['l', 'r', 'r', 'r']);
}
/** England against Scotland at the same salaries. */
export function tableNations(h: Helpers, prix: number, caption: string, salaires = [20000, 28000, 35000, 45000, 70000]) {
  return h.table(['Salary', 'England, Wales, NI', 'Scotland'], salaires.map((s) => [h.gbp(s), h.gbp(h.M.c2w({ prix, salaire: s }).net), h.gbp(h.M.c2w({ prix, salaire: s, nation: 'ecosse' }).net)]), caption, ['l', 'r', 'r']);
}
/** HMRC end-of-hire values for a few prices. */
export function tableRachat(h: Helpers, caption: string, prix = [400, 1000, 2000, 3500]) {
  const ages = h.P.c2w.rachat.ages.slice(0, 6);
  const nom = (m: number) => (m < 24 ? `${m} months` : `${m / 12} years`);
  return h.table(['Bike price', ...ages.map(nom)], prix.map((p) => [h.gbp(p), ...ages.map((a) => h.gbp(p * h.M.tauxRachat(p, a)))]), caption, ['l', 'r', 'r', 'r', 'r', 'r', 'r']);
}
/** Income tax bands of one nation, gross pay terms. */
export function tableBandes(h: Helpers, nation: Nation, caption: string) {
  const bandes = (nation === 'ecosse' ? h.P.impot.ecosse : h.P.impot.ruk) as Array<[number | null, number]>;
  let bas = 0; const pa = h.P.impot.pa;
  return h.table(['Rate', 'Pay from', 'Pay up to'], bandes.map(([haut, taux]) => { const row = [h.pc(taux), h.gbp(pa + bas + 1), haut === null ? 'and above' : h.gbp(pa + haut)]; bas = haut ?? bas; return row; }), caption, ['l', 'r', 'r']);
}
/** Link to the sheet, or to the bike's card in the catalogue. */
export const lienVelo = (h: Helpers, v: (typeof VELOS_BRUTS)[number], texte = nomVelo(v)) => { const a = h.a(v.slug, texte); return a === texte ? h.a('electric-bikes', texte).replace('">', `#${v.slug}">`) : a; };
/** Models of a category (or all), with the price and the Cycle to Work cost of the example salary. */
export function tableModeles(h: Helpers, caption: string, cat?: Categorie | ((v: Velo) => boolean)) {
  const l = VELOS_BRUTS.filter((v) => !cat || (typeof cat === 'function' ? cat(v) : v.category === cat)).sort((a, b) => Number(!!a.priceSeen) - Number(!!b.priceSeen) || a.priceGBP - b.priceGBP);
  return h.table(['Model', 'Price', 'Battery', 'Weight', `Through Cycle to Work on ${h.gbp(EX(h).salaire)}`], l.map((v) => [lienVelo(h, v), prixVu(v), v.batteryWh ? `${h.num(v.batteryWh)} Wh` : 'n/a', v.weightKg ? `${h.num(v.weightKg, 1)} kg` : 'n/a', h.gbp(coutC2W(v).rendu)]), caption, ['l', 'r', 'r', 'r', 'r']);
}
/** Yearly commute cost against the car for several distances. */
export function tableTrajets(h: Helpers, caption: string, wh: number) {
  return h.table(['One way', 'Miles a year', 'Car fuel a year', 'E-bike electricity a year'], [2, 3, 5, 8, 12].map((d) => { const r = h.M.trajet({ distance: d, jours: EX(h).jours, mpg: EX(h).mpg, pLitre: h.P.carburant.essence, parking: 0, whMile: wh }); return [`${d} miles`, h.num(r.miles), h.gbp(r.voiture), h.gbp(r.velo)]; }), caption, ['l', 'r', 'r', 'r']);
}

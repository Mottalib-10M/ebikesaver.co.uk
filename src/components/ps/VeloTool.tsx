/**
 * E-bike checker, one component, several modes on one engine (lib/engine/velo.ts, data/params-2026.json).
 * First render = build defaults (params.exemple); the shared link is read after mount (RECETTE §17.5).
 * The result follows typing (no Calculate button, §17.2). No personal data: a salary band, never a name.
 */
import { useEffect, useState, type ReactNode } from 'react';
import SelectField from '../ui/SelectField';
import NumberField from '../ui/NumberField';
import Toggle from '../ui/Toggle';
import { Shell, Head, Rows, Note, EtapeSuivante } from '../calc/kit';
import { REPLI, Chevron } from '../calc/MiniSim';
import * as M from '../../lib/engine/velo';
import type { Nation, Pret, Accel, Bande } from '../../lib/engine/velo';
import { P } from '../../lib/engine/params';
import { VELOS, WH_MILE } from '../../lib/velos';
import { SOURCES } from '../../lib/helpers';
import { aidesPour, SITUATION_NOM, ZONE_NOM, type Situation, type Zone } from '../../lib/aides';
import { readParams, updateURL } from '../../lib/url-state';

export type Mode = 'c2w' | 'regles' | 'rachat' | 'reste' | 'budget' | 'eapc' | 'trajet' | 'charge' | 'autonomie' | 'assurance' | 'credit' | 'aides';
export interface Opts {
  mode: Mode;
  /** Salary or nation given by the page (Scotland page, higher rate page). */
  salaire?: number; nation?: Nation; pret?: Pret;
  /** EAPC page focus: the throttle question first. */
  accel?: Accel;
  /** Battery given by the page (model sheet). */
  wh?: number;
  /** Commute: compare with public transport rather than a car. */
  transport?: boolean;
  /** Rules page for 2027: minimum wage from 1 April 2027. */
  futur?: boolean;
}
interface Props extends Opts { id: string; methodHref?: string; liens?: Record<string, string> }

const EX = P.exemple.valeurs;
const gbp = (n: number) => `${n < 0 ? '−' : ''}£${Math.round(Math.abs(n)).toLocaleString('en-GB')}`;
const gbp2 = (n: number) => `£${n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const pc = (x: number) => `${(Math.round(x * 1000) / 10).toLocaleString('en-GB')}%`;
const pence = (n: number) => `${n.toLocaleString('en-GB', { maximumFractionDigits: 1 })}p`;
const n0 = (n: number) => Math.round(n).toLocaleString('en-GB');
const NATION_OPT = (Object.keys(M.NATION_NOM) as Nation[]).map((k) => ({ value: k, label: M.NATION_NOM[k] }));
const PRET_OPT = (Object.keys(M.PRET_NOM) as Pret[]).map((k) => ({ value: k, label: M.PRET_NOM[k] }));
const AGES = P.c2w.rachat.ages.slice(0, 6);
const RACHAT_OPT = [{ value: '0', label: 'No, I will hand it back' }, ...AGES.map((m) => ({ value: String(m), label: m <= 24 ? `Yes, buy it at ${m} months` : `Yes, keep hiring it, buy it at ${m / 12} years` }))];
const DUREE_OPT = [{ value: '12', label: '12 months' }, { value: '18', label: '18 months' }, { value: '24', label: '24 months' }];
const BANDE_OPT = [{ value: 'a21', label: '21 or over' }, { value: 'a18', label: '18 to 20' }, { value: 'a16', label: 'Under 18' }, { value: 'apprenti', label: 'Apprentice (first year or under 19)' }];
const src = (k: string, texte?: string) => (SOURCES[k] ? <a href={SOURCES[k].url} className="underline" target="_blank" rel="nofollow noopener noreferrer">{texte ?? SOURCES[k].label}</a> : null);
const taxNote = <>Rates: {src('taux', `HMRC rates and thresholds for employers, ${P.taxYear}`)}. End-of-hire values: {src('eim21667a', 'HMRC EIM21667a')}.</>;

export default function VeloTool({ id, mode, salaire: salPage, nation: nationPage, pret: pretPage, accel: accelPage = 'aucun', wh: whPage, transport = false, futur = false, methodHref, liens = {} }: Props) {
  const [prix, setPrix] = useState<number>(EX.prix);
  const [salaire, setSalaire] = useState<number>(salPage ?? EX.salaire);
  const [nation, setNation] = useState<Nation>(nationPage ?? (EX.nation as Nation));
  const [pret, setPret] = useState<Pret>(pretPage ?? (EX.pret as Pret));
  const [pg, setPg] = useState('non');
  const [duree, setDuree] = useState<number>(EX.duree);
  const [rachat, setRachat] = useState(mode === 'rachat' ? '12' : '0');
  const [heures, setHeures] = useState<number>(EX.heures);
  const [bande, setBande] = useState<Bande>('a21');
  const [emploi, setEmploi] = useState('salarie');
  const [mois, setMois] = useState(4);
  const [budget, setBudget] = useState(1500);
  const [watts, setWatts] = useState(250);
  const [mph, setMph] = useState(15.5);
  const [pedales, setPedales] = useState('oui');
  const [accel, setAccel] = useState<Accel>(accelPage);
  const [approuve, setApprouve] = useState('non');
  const [horsRoute, setHorsRoute] = useState('non');
  const [age, setAge] = useState(30);
  const [distance, setDistance] = useState<number>(EX.distance);
  const [jours, setJours] = useState<number>(EX.jours);
  const [mpg, setMpg] = useState<number>(EX.mpg);
  const [pLitre, setPLitre] = useState<number>(P.carburant.essence);
  const [parking, setParking] = useState(0);
  const [billet, setBillet] = useState(30);
  const [wh, setWh] = useState<number>(whPage ?? 500);
  const [charges, setCharges] = useState(2);
  const [whMile, setWhMile] = useState<number>(WH_MILE);
  const [elecP, setElecP] = useState<number>(P.energie.elec);
  const [acompte, setAcompte] = useState(500);
  const [moisCredit, setMoisCredit] = useState('24');
  const [apr, setApr] = useState(14.9);
  const [situation, setSituation] = useState<Situation>('sans');
  const [zone, setZone] = useState<Zone>('autre');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const t = (k: string) => setTouched((x) => (x[k] ? x : { ...x, [k]: true }));

  useEffect(() => {
    const u = readParams(window.location.search);
    const s = Number(u.get('salaire')); if (s > 0 && s < 1e7 && salPage === undefined) setSalaire(s);
    const p = Number(u.get('prix')); if (p > 0 && p < 1e6) setPrix(p);
    const n = u.get('nation'); if ((n === 'ruk' || n === 'ecosse') && !nationPage) setNation(n);
    const l = u.get('pret'); if (l && l in M.PRET_NOM) setPret(l as Pret);
    const g = u.get('throttle'); if (g === 'marche' || g === 'complet') setAccel(g);
  }, []);
  useEffect(() => { if (['c2w', 'regles', 'rachat', 'reste', 'budget', 'credit'].includes(mode)) updateURL({ salaire, prix, nation }); }, [salaire, prix, nation]);

  const champPrix = <NumberField id={`${id}-prix`} label="Bike and kit, VAT included" unit="£" value={prix} onChange={(x) => { t('prix'); setPrix(x); }} min={100} max={20000} />;
  const champSalaire = <NumberField id={`${id}-salaire`} label="Your yearly salary before tax" unit="£" value={salaire} onChange={(x) => { t('salaire'); setSalaire(x); }} min={0} max={500000} />;
  const champNation = <SelectField id={`${id}-nation`} label="You pay income tax in" value={nation} onChange={(x) => { t('nation'); setNation(x as Nation); }} options={NATION_OPT} />;
  const champPret = <SelectField id={`${id}-pret`} label="Student loan" value={pret} onChange={(x) => { t('pret'); setPret(x as Pret); }} options={PRET_OPT} help="Your plan is on your payslip." />;
  const champDuree = <SelectField id={`${id}-duree`} label="Length of the hire" value={String(duree)} onChange={(x) => { t('duree'); setDuree(Number(x)); }} options={DUREE_OPT} />;
  const champRachat = <SelectField id={`${id}-rachat`} label="Keep the bike after the hire?" value={rachat} onChange={(x) => { t('rachat'); setRachat(x); }} options={RACHAT_OPT} help="Most schemes let you keep hiring it after the first hire, then buy it for less." />;

  let sources: ReactNode = null;
  const details = (contenu: ReactNode) => { sources = contenu; return null; };
  const blocSources = (contenu: ReactNode) => (
    <details data-details className="group mt-4 border-t border-navy-200 pt-3 text-sm">
      <summary className={REPLI}>Details and sources<Chevron /></summary>
      <Note>{contenu} How we compute it: {methodHref ? <a href={methodHref} className="underline">method</a> : 'see the method page'}.</Note>
    </details>
  );
  const empile = (['rachat', 'charge', 'autonomie', 'assurance', 'credit', 'aides'] as Mode[]).includes(mode);
  const grille = (c: ReactNode) => <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">{c}</div>;
  let form: ReactNode, result: ReactNode, suppose = '', champs: Array<{ options?: unknown }> = [];

  if (mode === 'c2w') {
    const r = M.c2w({ prix, salaire, nation, pret, pg: pg === 'oui', duree, rachatMois: Number(rachat) });
    const f = M.plancher({ salaire, mensuel: r.mensuel, heures, bande });
    const marginal = r.pct;
    champs = [{}, {}, { options: NATION_OPT }, { options: PRET_OPT }, { options: DUREE_OPT }, { options: RACHAT_OPT }];
    suppose = `Example for a ${gbp(prix)} e-bike and a £${n0(salaire)} salary in ${nation === 'ecosse' ? 'Scotland' : 'England'}`;
    form = grille(<>
      {champPrix}{champSalaire}{champNation}{champPret}{champDuree}{champRachat}
      <details className="group sm:col-span-2"><summary className={REPLI}>Hours, age, postgraduate loan<Chevron /></summary>
        <div className="mt-4 grid gap-x-4 gap-y-5 sm:grid-cols-2">
          <NumberField id={`${id}-heures`} label="Paid hours a week" value={heures} onChange={(x) => { t('heures'); setHeures(x); }} min={1} max={80} decimals={1} help="Used only to check the minimum wage floor." />
          <SelectField id={`${id}-bande`} label="Your age" value={bande} onChange={(x) => { t('bande'); setBande(x as Bande); }} options={BANDE_OPT} />
          <Toggle id={`${id}-pg`} label="Postgraduate loan too" value={pg} onChange={(x) => { t('pg'); setPg(x); }} options={[{ value: 'non', label: 'No' }, { value: 'oui', label: 'Yes' }]} />
        </div>
      </details>
    </>);
    result = (<>
      <Head label={Number(rachat) ? 'What the bike really costs you if you keep it, fee included' : 'What the hire really costs you if you hand the bike back'} value={gbp(r.final)} sub={`${gbp(r.mensuel)} a month off gross pay = ${gbp(r.netMensuel)} less take-home pay, once tax and NI are saved. Saving: ${pc(marginal)}.`} />
      {!Number(rachat) && <p data-rachat className="mt-2 text-sm font-medium text-navy-900">Keep it instead: about {gbp(r.final + prix * M.tauxRachat(prix, 12))} in all (buy at 12 months) or {gbp(r.final + prix * M.tauxRachat(prix, 48))} (hire to year 4). {duree} payments either way.</p>}
      {nation === 'ecosse' && (() => { const e = M.c2w({ prix, salaire, pret, pg: pg === 'oui', duree, rachatMois: Number(rachat) }).final; const d = Math.round(e - r.final); return <p data-nation className="mt-2 text-sm font-medium text-navy-900">In England, Wales or Northern Ireland the same bike would cost you {gbp(e)}: {d > 0 ? `Scotland saves you ${gbp(d)} more.` : d < 0 ? `Scotland costs you ${gbp(-d)} more.` : 'no difference at your salary.'}</p>; })()}
      <Rows rows={[
        ['Price of bike and kit', gbp(prix)],
        [`Income tax you no longer pay (at your top rate, ${pc(r.ecoImpot / (r.sacrificeAn * r.annees || 1))})`, `−${gbp(r.ecoImpot)}`],
        ['National Insurance you no longer pay', `−${gbp(r.ecoNi)}`],
        ...(r.ecoPret > 0.5 ? [['Student loan you no longer repay', `−${gbp(r.ecoPret)}`] as [string, string]] : []),
        ...(Number(rachat) ? [[`Fee to keep it (HMRC value at ${Number(rachat) < 24 ? `${rachat} months` : `${Number(rachat) / 12} years`})`, `+${gbp(r.frais)}`] as [string, string]] : []),
        ['Your real cost', gbp(r.final), true],
        ['Take-home pay lower by, each month', gbp(r.netMensuel)],
      ]} />
      {pret === 'aucun' && <p data-pret className="mt-3 text-sm text-navy-900">Student loan? Choose your plan above: it can add 9% to the saving.</p>}
      {!f.ok && <p data-alerte className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-navy-900">This would take your pay to {gbp2(f.horaire)} an hour, below the minimum wage of {gbp2(f.taux)}: the employer cannot accept it. Most you could sacrifice: {gbp(f.maxMensuel)} a month. A longer hire or a cheaper bike can fit.</p>}
      {prix > P.c2w.limiteFsma && <p className="mt-3 text-sm text-navy-700">Over {gbp(P.c2w.limiteFsma)}? Fine with any large scheme provider. Not sure your employer has the scheme? Ask HR.</p>}
      <EtapeSuivante texte={Number(rachat) ? 'The fee is set at the end, in a separate agreement: nothing in the hire can promise it.' : `Ask HR for a Cycle to Work voucher for ${gbp(prix)}, the full price (some providers call it a certificate), then spend it at a bike shop that takes it.`} lien={liens.rachat && !Number(rachat) ? ['What it costs to keep the bike at the end', liens.rachat] : liens.trajet ? ['How fast it pays back against the car', liens.trajet] : undefined} />
      {details(<>{taxNote} Your employer also saves {gbp(r.employeur)} of its own National Insurance at {pc(P.ni.employeur)}. We assume your pay and the rates stay as they are during the hire.</>)}
    </>);
  } else if (mode === 'regles') {
    const r = M.c2w({ prix, salaire, nation, duree });
    const f = M.plancher({ salaire, mensuel: r.mensuel, heures, bande, futur });
    const ok = emploi === 'salarie' && f.ok;
    champs = [{}, {}, {}, { options: DUREE_OPT }, { options: BANDE_OPT }, { options: [1, 2] }];
    suppose = `Example for a ${gbp(prix)} bike, £${n0(salaire)} a year over ${n0(heures)} hours a week`;
    form = grille(<>
      <Toggle id={`${id}-emploi`} label="You are" value={emploi} onChange={(x) => { t('emploi'); setEmploi(x); }} options={[{ value: 'salarie', label: 'Employed' }, { value: 'indep', label: 'Self-employed' }]} />
      {champPrix}{champSalaire}
      <NumberField id={`${id}-heures`} label="Paid hours a week" value={heures} onChange={(x) => { t('heures'); setHeures(x); }} min={1} max={80} decimals={1} />
      {champDuree}
      <SelectField id={`${id}-bande`} label="Your age" value={bande} onChange={(x) => { t('bande'); setBande(x as Bande); }} options={BANDE_OPT} />
    </>);
    result = (<>
      <Head label="Can you take this bike through the scheme?" reponse={ok ? 'Yes' : emploi !== 'salarie' ? 'No: employees only' : 'Not at this amount'} ton={ok ? 'favorable' : 'defavorable'} value={`${gbp(r.mensuel)} a month`} verdict />
      <Rows rows={[
        ['Pay per hour after the sacrifice', gbp2(f.horaire)],
        [futur ? 'Minimum wage for your age from 1 April 2027' : 'Minimum wage for your age', gbp2(f.taux)],
        ['Most you can sacrifice a month', gbp(f.maxMensuel)],
        ['Over £1,000?', prix > P.c2w.limiteFsma ? 'yes: your employer must use an approved scheme provider' : 'no'],
      ]} />
      <EtapeSuivante texte={emploi !== 'salarie' ? 'Self-employed people cannot join: the scheme works through PAYE pay. A bike you use for the business is an expense question for your accountant.' : ok ? 'Your employer must offer the scheme to the whole workforce, and at least half of the bike\'s use should be for journeys to work.' : 'Ask for a longer hire or choose a cheaper bike: the monthly amount must leave you at or above the minimum wage.'} lien={liens.c2w ? ['How much it saves you', liens.c2w] : undefined} />
      {details(<>{src('dftGuide')}; {src('sacrifice')}; minimum wage from {src('taux', 'HMRC rates 2026 to 2027')}. Hourly pay = (salary − sacrifice for a year) ÷ (hours × 52).</>)}
    </>);
  } else if (mode === 'rachat') {
    const m = Number(rachat) || 12;
    const taux = M.tauxRachat(prix, m);
    champs = [{}, { options: RACHAT_OPT }];
    suppose = `Example for a ${gbp(prix)} bike bought at ${m < 24 ? `${m} months` : `${m / 12} years`}`;
    form = grille(<>{champPrix}{champRachat}</>);
    result = (<>
      <Head label="Fee to keep the bike (HMRC value)" value={gbp(prix * taux)} sub={taux ? `${pc(taux)} of the original price, for a bike ${prix < 500 ? 'under £500' : 'of £500 or more'}.` : 'Negligible at this age: HMRC accepts a value close to nothing.'} />
      <Rows rows={AGES.map((a) => [a < 24 ? `At ${a} months` : `At ${a / 12} years`, gbp(prix * M.tauxRachat(prix, a))] as [string, string])} />
      <EtapeSuivante texte="Paying less than this value makes the difference taxable as pay. Many providers offer to extend the hire instead, then sell at the lower 4-year value." lien={liens.c2w ? ['Your full cost with the tax saving', liens.c2w] : undefined} />
      {details(<>{src('eim21667a')}: price including VAT; equipment fitted to the bike counts, a helmet does not.</>)}
    </>);
  } else if (mode === 'reste') {
    const r = M.reste({ prix, duree, mois, salaire, nation });
    champs = [{}, { options: DUREE_OPT }, {}, {}];
    suppose = `Example for a ${gbp(prix)} bike, ${mois} months into a ${duree}-month hire`;
    form = grille(<>
      {champPrix}{champDuree}
      <NumberField id={`${id}-mois`} label="Months already paid" value={mois} onChange={(x) => { t('mois'); setMois(x); }} min={0} max={24} />
      {champSalaire}
    </>);
    result = (<>
      <Head label="Still owed on the hire" value={gbp(r.brut)} sub={`${r.moisRestants} payments of ${gbp(prix / duree)} left.`} />
      <Rows rows={[
        ['Bike stolen, deductions carry on from gross pay', `${gbp(r.siPrelevement)} after tax and NI`],
        ['You leave and pay the rest from net pay', `${gbp(r.brut)}, no tax saving`],
      ]} />
      <EtapeSuivante texte="Salary sacrifice payments carry on after a theft, whatever the insurer pays. Read your hire agreement for what happens when you leave: the employer may ask for the unpaid balance." lien={liens.assurance ? ['Insuring the bike during the hire', liens.assurance] : undefined} />
      {details(<>{src('dftGuide')} (questions 5 and B.5). {taxNote}</>)}
    </>);
  } else if (mode === 'budget') {
    const max = M.prixMax(budget, { salaire, nation, pret, duree });
    const liste = VELOS;
    const dedans = liste.filter((v) => v.prix <= max).sort((a, b) => b.prix - a.prix);
    const moinsCher = [...liste].sort((a, b) => a.prix - b.prix)[0];
    champs = [{}, {}, { options: NATION_OPT }, { options: PRET_OPT }];
    suppose = `Example for £${n0(budget)} you are ready to pay, on a £${n0(salaire)} salary`;
    form = grille(<>
      <NumberField id={`${id}-budget`} label="What you are ready to pay, after the saving" unit="£" value={budget} onChange={(x) => { t('budget'); setBudget(x); }} min={100} max={20000} />
      {champSalaire}{champNation}{champPret}
    </>);
    result = (<>
      <Head label="Bike price that fits through Cycle to Work" value={gbp(max)} sub={`A ${gbp(max)} bike costs you about ${gbp(M.c2w({ prix: max, salaire, nation, pret, duree }).net)} once the tax and NI saving is counted, before any end-of-hire fee.`} />
      {dedans.length
        ? <Rows rows={dedans.slice(0, 5).map((v) => [v.nom, `${gbp(v.prix)}, you pay ${gbp(M.c2w({ prix: v.prix, salaire, nation, pret, duree }).net)}`] as [string, string])} />
        : <p data-aucun className="mt-3 text-sm text-navy-900">{`None of our ${liste.length} bikes with a current price fits this budget. The cheapest, the ${moinsCher.nom}, would cost you about ${gbp(M.c2w({ prix: moinsCher.prix, salaire, nation, pret, duree }).net)}.`}</p>}
      <EtapeSuivante texte="Prices are the makers' list prices on the day we read them; shops can charge less." lien={liens.c2w ? ['Your full cost, fee included', liens.c2w] : undefined} />
      {details(<>{taxNote} Bike prices: each card names its source and the date we read it.</>)}
    </>);
  } else if (mode === 'eapc' || mode === 'assurance') {
    const v = M.verifEapc({ watts, mph, pedales: pedales === 'oui', accel, approuve: approuve === 'oui', horsRoute: horsRoute === 'oui', age });
    const pointe = v.statut === 'moteur' && v.raisons.length === 1 && watts > P.eapc.watts && watts < 500;
    const rep = pointe ? `Illegal if ${watts} W is the continuous rating; check the plate` : v.statut === 'eapc' ? (v.ageOk ? 'Legal as a normal bicycle' : 'Legal bike, but not for a rider under 14') : v.statut === 'approbation' ? 'Only if the bike is type approved' : 'Not legal to ride as an e-bike';
    const ton = v.statut === 'eapc' && v.ageOk ? 'favorable' : v.statut === 'approbation' || pointe ? 'attention' : 'defavorable';
    const ACCEL_OPT = [{ value: 'aucun', label: 'None, it helps only when I pedal' }, { value: 'marche', label: 'Walk or start assist, up to 3.7 mph' }, { value: 'complet', label: 'Throttle that drives it without pedalling' }];
    champs = mode === 'assurance' ? [{}, {}, { options: ACCEL_OPT }] : [{}, {}, { options: [1, 2] }, { options: ACCEL_OPT }, {}];
    suppose = `Example for a ${watts} W motor that stops helping at ${mph} mph${accel === 'complet' ? ', with a throttle' : ''}`;
    form = grille(<>
      <NumberField id={`${id}-watts`} label="Motor power, from the plate or the advert" unit="W" value={watts} onChange={(x) => { t('watts'); setWatts(x); }} min={50} max={3000} help="The limit is 250 W continuous. If the advert says more than 250 W, it may be the peak power: ask the seller what the plate says." />
      <NumberField id={`${id}-mph`} label="Assist stops at" unit="mph" value={mph} onChange={(x) => { t('mph'); setMph(x); }} min={5} max={50} decimals={1} help="The legal limit is 15.5 mph (25 km/h)." />
      {mode === 'eapc' && <Toggle id={`${id}-pedales`} label="Can it be pedalled like a normal bike?" value={pedales} onChange={(x) => { t('pedales'); setPedales(x); }} options={[{ value: 'oui', label: 'Yes' }, { value: 'non', label: 'No' }]} />}
      <SelectField id={`${id}-accel`} label="Throttle" value={accel} onChange={(x) => { t('accel'); setAccel(x as Accel); }} options={ACCEL_OPT} className="sm:col-span-2" />
      {accel === 'complet' && <Toggle id={`${id}-approuve`} label="Type approved (paperwork says so)" value={approuve} onChange={(x) => { t('approuve'); setApprouve(x); }} options={[{ value: 'non', label: 'No or not sure' }, { value: 'oui', label: 'Yes' }]} />}
      {mode === 'eapc' && <Toggle id={`${id}-hr`} label="Has an off-road or unlimited mode" value={horsRoute} onChange={(x) => { t('hr'); setHorsRoute(x); }} options={[{ value: 'non', label: 'No' }, { value: 'oui', label: 'Yes' }]} />}
      {mode === 'eapc' && <NumberField id={`${id}-age`} label="Age of the rider" value={age} onChange={(x) => { t('age'); setAge(x); }} min={5} max={110} help="Riders must be 14 or over." />}
    </>);
    const assure = v.statut === 'eapc' ? 'Not required by law; theft and liability cover are your choice' : 'Required, with a licence, registration, tax and a motorcycle helmet';
    result = (<>
      <Head label={mode === 'assurance' ? 'Insurance required by law?' : 'What the law says about this bike'} reponse={mode === 'assurance' ? (v.statut === 'eapc' ? 'No' : pointe ? 'Yes, unless the plate says 250 W continuous' : 'Yes, motor insurance') : rep} ton={ton} value={pointe ? `an e-bike only if the plate says ${P.eapc.watts} W continuous` : v.statut === 'eapc' ? 'an electrically assisted pedal cycle (EAPC)' : v.statut === 'approbation' ? 'twist and go, needs approval' : 'moped or motorcycle'} verdict />
      <Rows rows={[
        ...(pointe ? [['Peak or continuous?', `adverts often quote peak power. If the plate says ${P.eapc.watts} W continuous, it is a legal e-bike; if ${watts} W is the continuous rating, it is a motor vehicle and the lines below apply.`] as [string, string]] : []),
        ['Rules met', v.raisons.length ? `no: ${v.raisons.join('; ')}` : `yes: ${P.eapc.watts} W or less, help stops by ${P.eapc.mph} mph`],
        ['Insurance', assure],
        ...(mode === 'eapc' && v.statut !== 'moteur' ? [[`Rider aged ${age}`, v.ageOk ? `OK, riders must be ${P.eapc.age} or over` : `too young, riders must be ${P.eapc.age} or over`] as [string, string]] : []),
        ['Licence, registration, road tax', v.statut === 'eapc' ? 'none needed' : 'all needed, with a motorcycle helmet'],
        ['Helmet', v.statut === 'eapc' ? 'not required by law, recommended' : 'motorcycle helmet required'],
        ['Where you can ride', v.statut === 'eapc' ? 'roads, cycle lanes and tracks; never the pavement' : 'not on roads, cycle lanes or paths unless registered, taxed and insured like a moped'],
      ]} />
      <EtapeSuivante texte={v.statut === 'approbation' ? 'Ask the seller for the type approval certificate; without it, an individual approval (MSVA) is the route, in the low powered moped category.' : v.statut === 'moteur' ? 'As described, this bike is not road-legal as an e-bike. Before you buy, look for a motor rated 250 W continuous with help that stops at 15.5 mph; otherwise it must be approved, registered, taxed and insured like a moped.' : `Anyone aged ${P.eapc.age} or over can ride it on roads and cycle lanes like an ordinary bicycle, in England, Scotland, Wales and Northern Ireland.`} lien={v.statut !== 'eapc' && liens.legaux ? ['See legal e-bikes at £2,000 or less', liens.legaux] : liens.c2w && v.statut === 'eapc' ? ['Buying it through your work? Cycle to Work', liens.c2w] : undefined} />
      {details(<>{src('eapcFiche')}; {src('eapcRegles')}; {src('nidirect')}.</>)}
    </>);
  } else if (mode === 'trajet') {
    const r = M.trajet({ distance, jours, mpg, pLitre, parking, whMile, billet, mode: transport ? 'transport' : 'voiture' });
    const net = M.c2w({ prix, salaire, nation }).net;
    const mois = r.economie > 0 ? Math.ceil(net / (r.economie / 12)) : 0;
    champs = transport ? [{}, {}, {}, {}] : [{}, {}, {}, {}, {}];
    suppose = transport ? `Example for ${distance} miles each way, ${jours} days a week, a £${n0(billet)} weekly ticket` : `Example for ${distance} miles each way, ${jours} days a week, a ${mpg} mpg petrol car`;
    form = grille(<>
      <NumberField id={`${id}-dist`} label="Distance to work, one way" unit="miles" value={distance} onChange={(x) => { t('dist'); setDistance(x); }} min={0.5} max={40} decimals={1} />
      <NumberField id={`${id}-jours`} label="Days a week you would ride" value={jours} onChange={(x) => { t('jours'); setJours(x); }} min={1} max={7} />
      {transport
        ? <NumberField id={`${id}-billet`} label="Your weekly ticket or fares" unit="£" value={billet} onChange={(x) => { t('billet'); setBillet(x); }} min={0} max={500} />
        : <>
          <NumberField id={`${id}-mpg`} label="Your car's fuel economy" unit="mpg" value={mpg} onChange={(x) => { t('mpg'); setMpg(x); }} min={10} max={100} />
          <NumberField id={`${id}-litre`} label="Fuel price" unit="p/litre" value={pLitre} onChange={(x) => { t('litre'); setPLitre(x); }} min={50} max={300} decimals={2} help={`UK average petrol, week of ${P.carburant.semaine}: ${P.carburant.essence}p; diesel ${P.carburant.diesel}p.`} />
          <NumberField id={`${id}-parking`} label="Parking a day" unit="£" value={parking} onChange={(x) => { t('parking'); setParking(x); }} min={0} max={60} decimals={2} />
        </>}
      <NumberField id={`${id}-prix`} label="E-bike price" unit="£" value={prix} onChange={(x) => { t('prix'); setPrix(x); }} min={100} max={20000} help={`Counted at its Cycle to Work cost on a £${n0(salaire)} salary: ${gbp(net)}.`} />
    </>);
    result = (<>
      <Head label="Saved a year by riding instead" value={gbp(r.economie)} sub={`${n0(r.miles)} miles a year over ${n0(M.SEMAINES)} working weeks. ${mois ? `The bike pays for itself in about ${mois} months.` : 'At these figures the bike does not pay for itself on running costs alone.'}`} />
      <Rows rows={[
        [transport ? 'Tickets a year' : 'Car fuel and parking a year', gbp(transport ? r.transport : r.voiture)],
        ['E-bike electricity a year', gbp(r.velo)],
        ['Bike through Cycle to Work', gbp(net)],
      ]} />
      <EtapeSuivante texte="Insurance, servicing and the car costs you keep (tax, MOT, insurance) are not in this sum: add what applies to you." lien={liens.c2w ? ['Your Cycle to Work cost in detail', liens.c2w] : undefined} />
      {details(<>Fuel: {src('carburant')}. Electricity: {src('ofgem', `Ofgem price cap, ${P.energie.periode}`)} ({pence(P.energie.elec)}/kWh). E-bike use: {n0(whMile)} Wh a mile, the median the makers' own range claims imply (see the method). Working weeks: 52 less 5.6 weeks of statutory holiday.</>)}
    </>);
  } else if (mode === 'credit') {
    const emprunt = Math.max(0, prix - acompte), n = Number(moisCredit);
    const m = M.mensualite(emprunt, n, apr), interets = m * n - emprunt, total = Math.min(acompte, prix) + m * n;
    const c = M.c2w({ prix, salaire, nation }), net = c.net, garde = net + prix * M.tauxRachat(prix, 48);
    const MOIS_OPT = [6, 12, 18, 24, 36, 48].map((x) => ({ value: String(x), label: `${x} months` }));
    champs = [{}, {}, {}, { options: MOIS_OPT }, {}];
    suppose = `Example for a ${gbp(prix)} bike, ${gbp(acompte)} deposit, ${n} months at ${apr}% APR`;
    form = grille(<>
      <NumberField id={`${id}-prix`} label="Price of the bike" unit="£" value={prix} onChange={(x) => { t('prix'); setPrix(x); }} min={100} max={20000} />
      <NumberField id={`${id}-acompte`} label="Deposit" unit="£" value={acompte} onChange={(x) => { t('acompte'); setAcompte(x); }} min={0} max={20000} />
      <NumberField id={`${id}-apr`} label="APR in the offer" unit="%" value={apr} onChange={(x) => { t('apr'); setApr(x); }} min={0} max={100} decimals={1} help="0 for interest-free credit." />
      <SelectField id={`${id}-mois`} label="Number of payments" value={moisCredit} onChange={(x) => { t('mois'); setMoisCredit(x); }} options={MOIS_OPT} />
      <NumberField id={`${id}-salaire`} label="Salary, to compare with Cycle to Work" unit="£" value={salaire} onChange={(x) => { t('salaire'); setSalaire(x); }} min={0} max={500000} help="Not employed? Ignore the comparison." />
    </>);
    result = (<>
      <Head label="Each month" value={gbp2(m)} sub={`${n} payments after a ${gbp(Math.min(acompte, prix))} deposit. The credit costs you ${gbp(interets)}.`} />
      <Rows rows={[
        ['Amount borrowed', gbp(emprunt)],
        ['Interest', gbp(interets)],
        ['Total paid, deposit included', gbp(total), true],
        ['Cycle to Work, employees only: bike given back', `${gbp(net)}, ${gbp(c.netMensuel)} a month for 12 months`],
        ['Cycle to Work, bike kept: hire to year 4, then the fee', gbp(garde)],
      ]} />
      {total > garde && <p data-verdict className="mt-3 text-sm font-medium text-navy-900">If your employer has Cycle to Work, it costs you {gbp(total - garde)} less in all, bike kept, even if its monthly payment is higher.</p>}
      {apr > 0 && emprunt > 0 && acompte >= prix * 0.2 && <p data-zero className="mt-3 text-sm font-medium text-navy-900">Your deposit is at least 20%: some shops then offer 0% over 6 to 24 months. Over 24 months that would be {gbp2(emprunt / 24)} a month, without interest. Ask before you sign.</p>}
      <EtapeSuivante texte="Compare the total, not the monthly amount. A shop's 0% offer often asks for a deposit and a minimum price: read its representative example." lien={liens.c2w ? ['Cycle to Work with your salary', liens.c2w] : undefined} />
      {details(<>Payment worked out from the APR as a yearly effective rate, with equal payments and no other fee. Checked against the examples printed by {src('tredz', 'Tredz')} and {src('v12', 'E-Bikeshop')}. {taxNote}</>)}
    </>);
  } else if (mode === 'aides') {
    const l = aidesPour(situation, zone), argent = l.filter((a) => a.etat === 'open' && a.achat);
    const r = M.c2w({ prix, salaire, nation: zone === 'ecosse' ? 'ecosse' : 'ruk' });
    const SIT_OPT = Object.entries(SITUATION_NOM).map(([value, label]) => ({ value, label })), ZONE_OPT = Object.entries(ZONE_NOM).map(([value, label]) => ({ value, label }));
    const employe = situation === 'salarie';
    champs = [{ options: SIT_OPT }, { options: ZONE_OPT }, ...(employe ? [{}, {}] : [])];
    suppose = `Example for someone ${{ sans: 'retired, studying or not working', indep: 'self-employed', salarie: 'employed', pro: 'asking for a business or a group' }[situation]}, ${{ autre: 'in an English town without a scheme we know of' }[zone as 'autre'] ?? `in ${ZONE_NOM[zone]}`}`;
    form = grille(<>
      <SelectField id={`${id}-situation`} label="You are" value={situation} onChange={(x) => { t('situation'); setSituation(x as Situation); }} options={SIT_OPT} />
      <SelectField id={`${id}-zone`} label="Where you live or work" value={zone} onChange={(x) => { t('zone'); setZone(x as Zone); }} options={ZONE_OPT} />
      {employe && <>{champPrix}{champSalaire}</>}
    </>);
    result = (<>
      <Head label={employe ? 'Main help: Cycle to Work, through your employer' : 'Money off a purchase, as of 13 December 2026'} reponse={employe ? `About ${gbp(r.economie)} off a ${gbp(prix)} bike` : argent.length ? `Maybe: ${argent[0].montant}` : 'No open grant found'} ton={employe ? 'favorable' : argent.length ? 'attention' : undefined} value={employe ? `${pc(r.pct)} of the price, before any fee to keep the bike` : argent.length ? `${argent[0].nom}, to be confirmed with ${argent[0].source}` : l.some((a) => a.etat === 'open' && !a.relais) ? 'but a bike to borrow, try or hire, below' : l.some((a) => a.relais) ? 'only a fund that a charity must apply to for you, below' : 'nothing for individuals on the official pages we read'} />
      {l.length > 0 && <ul data-aides className="mt-4 list-none space-y-3 p-0 text-sm text-navy-900">{l.map((a) => <li key={a.id}><strong>{a.etat === 'open' ? 'Open' : 'Closed'}</strong>: <a href={a.url} className="underline" target="_blank" rel="nofollow noopener noreferrer">{a.nom}</a>, {a.montant}.<span className="mt-0.5 block text-navy-700">{a.detail}</span></li>)}</ul>}
      <EtapeSuivante texte={employe ? 'Your employer has to run the scheme: ask HR first.' : situation === 'indep' ? 'If you use the bike for your business, its cost can be an allowable expense. Riding from home to work does not count.' : situation === 'pro' ? 'Apply before you buy: grants do not pay for a bike already bought.' : 'Ask your council whether it lends e-bikes: these schemes open and close with each yearly budget.'} lien={employe ? (liens.c2w ? ['Your full cost, fee included', liens.c2w] : undefined) : situation === 'sans' && liens.legaux ? ['Paying yourself? Legal e-bikes at £2,000 or less', liens.legaux] : liens.credit ? ['What paying monthly costs', liens.credit] : undefined} />
      {details(<>Each scheme links to the official page we read on 13 December 2026. Funds run out: confirm with the council or the fund before you count on it.</>)}
    </>);
  } else if (mode === 'charge') {
    const c = M.coutCharge(wh, elecP);
    champs = [{}, {}, {}];
    suppose = `Example for a ${n0(wh)} Wh battery charged ${charges} times a week`;
    form = grille(<>
      <NumberField id={`${id}-wh`} label="Battery size" unit="Wh" value={wh} onChange={(x) => { t('wh'); setWh(x); }} min={100} max={2000} help="On the battery label: volts × amp-hours = Wh (36 V × 14 Ah ≈ 500 Wh)." />
      <NumberField id={`${id}-charges`} label="Full charges a week" value={charges} onChange={(x) => { t('charges'); setCharges(x); }} min={0} max={14} decimals={1} />
      <NumberField id={`${id}-elec`} label="Your electricity price" unit="p/kWh" value={elecP} onChange={(x) => { t('elec'); setElecP(x); }} min={1} max={100} decimals={2} help={`Price cap, ${P.energie.periode}: ${pence(P.energie.elec)}.`} />
    </>);
    result = (<>
      <Head label="One full charge" value={`${pence(c)}`} sub={`${gbp(c * charges * 52 / 100)} a year at ${charges} charges a week.`} />
      <Rows rows={[['A month', gbp(c * charges * 52 / 12 / 100)], ['A year', gbp(c * charges * 52 / 100)], ['Per mile, at the makers\' median use', `${pence(WH_MILE / 1000 * elecP)}`]]} />
      <EtapeSuivante texte="The charger loses a little energy as heat, so the meter reads slightly more than the battery size." lien={liens.trajet ? ['Against the car on your commute', liens.trajet] : undefined} />
      {details(<>{src('ofgem')}.</>)}
    </>);
  } else {
    const miles = whMile > 0 ? wh / whMile : 0;
    champs = [{}, {}];
    suppose = `Example for a ${n0(wh)} Wh battery at ${n0(whMile)} Wh a mile`;
    form = grille(<>
      <NumberField id={`${id}-wh`} label="Battery size" unit="Wh" value={wh} onChange={(x) => { t('wh'); setWh(x); }} min={100} max={2000} />
      <NumberField id={`${id}-whm`} label="Energy used a mile" unit="Wh" value={whMile} onChange={(x) => { t('whm'); setWhMile(x); }} min={3} max={60} decimals={1} help={`${n0(WH_MILE)} Wh is the median the makers' best-case claims imply; hills, cold, wind and high assist use more.`} />
    </>);
    result = (<>
      <Head label="Range on one charge" value={`${n0(miles)} miles`} sub={`Your commute of ${distance} miles each way: about ${Math.max(0, Math.floor(miles / (distance * 2)))} return trips a charge.`} />
      <Rows rows={[10, 15, 20, 25].map((w) => [`At ${w} Wh a mile`, `${n0(wh / w)} miles`] as [string, string])} />
      <EtapeSuivante texte="Lithium-ion batteries lose capacity with age and in the cold: plan on less range in winter." lien={liens.charge ? ['What a charge costs', liens.charge] : undefined} />
      {details(<>Makers' range claims: each bike's card links to the page we read.</>)}
    </>);
  }
  return <Shell id={id} lang="en" form={form} result={result} after={sources !== null ? blocSources(sources) : null} exemple={{ touched, suppose, champs }} empile={empile} />;
}

/** Shared by the written duels: page shape, prices in sentences, table of the cost after tax. */
import { defineGuide, type PageDef, type Helpers } from '../lib/guide-types';
import { velo, nomVelo, prixVu, type Velo } from '../lib/velos';

export interface T { title: string; description: string; h1: string; nav: string; card: string; intro: string; pour: [string, string]; resume: (h: Helpers) => string; faqs: Array<{ q: string; a: string }>; body: (h: Helpers) => string }
export const duel = (id: string, a: string, b: string, order: number, type: string, t: T): PageDef => defineGuide({
  id, group: 'duels', order, duel: [velo(a).slug, velo(b).slug], pour: t.pour, related: ['compare-electric-bikes', type, 'cycle-to-work-calculator'], sources: ['taux', 'eapcFiche'],
  en: { ...t, slug: id, intro: () => `${t.title.split(' UK')[0]} ${t.intro}`, body: (h) => `${t.body(h)}\n${tableauDuel(h, velo(a), velo(b))}`, faqs: () => t.faqs },
});
const SALAIRES = [32000, 45000, 60000, 110000];
/** What each bike costs at four salaries, and what separates them once tax is off. */
const tableauDuel = (h: Helpers, a: Velo, b: Velo) => { const net = (v: Velo, s: number) => h.M.c2w({ prix: v.priceGBP, salaire: s, duree: 18 }).net; const vieux = [a, b].find((v) => v.priceSeen); return `<h2>${vieux ? 'Each bike after tax, by salary' : 'The gap after tax, by salary'}</h2>
${h.table(['Salary', nomVelo(a), nomVelo(b), ...(vieux ? [] : ['Difference'])], SALAIRES.map((s) => [h.gbp(s), h.gbp(net(a, s)), h.gbp(net(b, s)), ...(vieux ? [] : [h.gbp(Math.abs(net(a, s) - net(b, s)))])]), `Cost through Cycle to Work at ${vieux ? `the prices shown, the ${vieux.model}'s seen in ${vieux.priceSeen}` : 'the list prices'}, 18-month hire, England, Wales or Northern Ireland, ${h.P.taxYear}, no student loan, bike handed back.`, ['l', 'r', 'r', 'r'])}
<p>To keep the bike, add the fee: at the four-year value, ${h.gbp(a.priceGBP * h.P.c2w.rachat.plus500[4])} for the ${a.model} and ${h.gbp(b.priceGBP * h.P.c2w.rachat.plus500[4])} for the ${b.model}.</p>`; };
export const p = (_h: Helpers, s: string) => prixVu(velo(s));
export const ecart = (h: Helpers, a: string, b: string) => h.gbp(Math.abs(velo(a).priceGBP - velo(b).priceGBP));


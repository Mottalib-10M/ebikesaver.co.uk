/** Two bikes side by side: same function for the written duels (build) and "your own duel" (browser). A criterion is
 *  decided only when both figures are published and clearly apart (`ecart`); the advice also asks that the winner be good
 *  enough for it (`niveau`): 25 kg against 28 does not make a bike one carries. */
import { VELOS_BRUTS, CATEGORIE_NOM, EAPC_TEXTE, type Velo } from './velos';

const n = (x: number, d = 0) => x.toLocaleString('en-GB', { maximumFractionDigits: d });
export const VIDE = 'not published';
/** What the maximum total weight leaves for rider and luggage. */
export const charge = (v: Velo) => (v.maxKg && v.weightKg ? Math.round(v.maxKg - v.weightKg) : null);

export function donnees(v: Velo): Array<[string, string]> {
  return [
    ['UK price', `£${n(v.priceGBP)}${v.priceSeen ? ` (price seen in ${v.priceSeen})` : ''}${v.offerGBP ? ` (on offer at £${n(v.offerGBP)} when read)` : ''}`],
    ['Type', CATEGORIE_NOM[v.category] + (v.lowStep ? ', low frame' : '')],
    ['Motor', v.motor],
    ['Torque', v.torqueNm ? `${v.torqueNm} Nm` : VIDE],
    ['Battery', v.batteryWh ? `${n(v.batteryWh)} Wh${v.batteryMaxWh ? `, up to ${n(v.batteryMaxWh)} Wh with options` : ''}` : VIDE],
    ['Range claimed, best case', v.rangeMiles ? `${v.rangeMiles} miles${v.rangeWh !== v.batteryWh && v.rangeWh ? ` with ${n(v.rangeWh)} Wh` : ''}` : VIDE],
    ['Weight', v.weightKg ? `${n(v.weightKg, 1)} kg${v.weightNote ? ` (${v.weightNote})` : ''}` : VIDE],
    ['Maximum total weight', v.maxKg ? `${v.maxKg} kg` : VIDE],
    ['Left for rider and luggage', charge(v) ? `${charge(v)} kg` : VIDE],
    ['Gears', v.drive],
    ['UK e-bike limits', EAPC_TEXTE[v.eapc]],
  ];
}

interface Critere { id: string; nom: string; titre: string; unite: string; bas: boolean; d?: number; /** Smallest gap that counts, as a share of the larger figure. */ ecart: number; /** Level the winner needs for the advice to hold. */ niveau: number; val: (v: Velo) => number | null; pour: string }
const CRITERES: Critere[] = [
  { id: 'price', nom: 'Price', titre: 'Cheaper', unite: '£', bas: true, ecart: 0.03, niveau: Infinity, val: (v) => v.priceGBP, pour: 'price comes first' },
  { id: 'battery', nom: 'Battery', titre: 'Bigger battery', unite: 'Wh', bas: false, ecart: 0.15, niveau: 500, val: (v) => v.batteryWh, pour: 'you want fewer charges' },
  { id: 'weight', nom: 'Weight', titre: 'Lighter', unite: 'kg', bas: true, d: 1, ecart: 0.1, niveau: 22, val: (v) => v.weightKg, pour: 'you lift or carry the bike' },
  { id: 'torque', nom: 'Torque', titre: 'Stronger on hills', unite: 'Nm', bas: false, ecart: 0.15, niveau: 65, val: (v) => v.torqueNm, pour: 'your route is hilly or loaded' },
  { id: 'load', nom: 'Load', titre: 'Carries more', unite: 'kg', bas: false, ecart: 0.1, niveau: 120, val: charge, pour: 'you carry heavy loads' },
];
const ecrit = (c: Critere, x: number) => (c.id === 'price' ? `£${n(x)}` : `${n(x, c.d ?? 0)} ${c.unite}`);

/** An offer read the same day can turn the order of the list prices round: then price decides nothing. */
const offreInverse = (a: Velo, b: Velo) => (a.priceGBP < b.priceGBP) !== ((a.offerGBP ?? a.priceGBP) < (b.offerGBP ?? b.priceGBP));

const prixAncien = (a: Velo, b: Velo) => !!(a.priceSeen || b.priceSeen);

export interface Avance { id: string; titre: string; v: Velo; detail: string; /** Advice, or null when the figure leads without justifying one. */ pour: string | null }
export function avances(a: Velo, b: Velo): Avance[] {
  return CRITERES.flatMap((c) => {
    const x = c.val(a), y = c.val(b);
    if (!x || !y || x === y || (c.id === 'price' && (prixAncien(a, b) || offreInverse(a, b))) || Math.abs(x - y) / Math.max(x, y) < c.ecart) return [];
    const premier = (x < y) === c.bas, [g, p] = premier ? [x, y] : [y, x];
    return [{ id: c.id, titre: c.titre, v: premier ? a : b, detail: c.id === 'price' ? `${ecrit(c, p - g)} less at list price` : `${ecrit(c, g)} against ${ecrit(c, p)}`, pour: (c.bas ? g <= c.niveau : g >= c.niveau) ? c.pour : null }];
  });
}
/** Figures that decide nothing: level, or missing on one side. */
export const indecis = (a: Velo, b: Velo) => CRITERES.filter((c) => !avances(a, b).some((x) => x.id === c.id)).map((c) => `${c.nom.toLowerCase()} (${c.id === 'price' && prixAncien(a, b) ? 'one of the two is not a current price' : c.id === 'price' && offreInverse(a, b) ? 'list prices and offers say the opposite: see the table' : c.val(a) && c.val(b) ? 'almost the same' : `not published for ${[a, b].filter((v) => !c.val(v)).map((v) => v.model).join(' or ')}`})`);
export const pourQui = (v: Velo, autre: Velo) => {
  const l = avances(v, autre).filter((x) => x.v.slug === v.slug && x.pour).map((x) => x.pour!);
  return l.length ? `if ${l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}` : l[0]}.` : 'no figure speaks clearly for it; the test ride, the fit and the shop decide.';
};
/** Strong and weak points: top or bottom third among the bikes of the same type that publish the figure (four at least). */
export function rangs(v: Velo): Array<{ bon: boolean; texte: string }> {
  const groupe = VELOS_BRUTS.filter((x) => x.category === v.category);
  return CRITERES.flatMap((c) => {
    if (c.id === 'price' && v.priceSeen) return [];
    const x = c.val(v), tous = groupe.filter((g) => c.id !== 'price' || !g.priceSeen).map(c.val).filter((y): y is number => !!y);
    if (!x || tous.length < 4) return [];
    const rang = 1 + tous.filter((y) => (c.bas ? y < x : y > x)).length, tiers = Math.ceil(tous.length / 3);
    if (rang > tiers && rang <= tous.length - tiers) return [];
    return [{ bon: rang <= tiers, texte: `${c.nom}: ${ecrit(c, x)}, ${rang}${['st', 'nd', 'rd'][rang - 1 - (rang > 20 ? 20 : 0)] ?? 'th'} of ${tous.length}, ${c.id === 'price' ? 'cheapest' : c.bas ? 'lightest' : 'highest'} first` }];
  });
}
/** Closest bikes: same type, then nearest price. */
export const proches = (v: Velo) => VELOS_BRUTS.filter((x) => x.slug !== v.slug).sort((a, b) => Number(a.category !== v.category) - Number(b.category !== v.category) || Math.abs(a.priceGBP - v.priceGBP) - Math.abs(b.priceGBP - v.priceGBP));

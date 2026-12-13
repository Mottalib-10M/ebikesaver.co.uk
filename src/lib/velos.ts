/** E-bikes sold in the UK (data/velos.json): price in pounds with its source and date, figures as printed, photo under a free licence. */
import raw from '../data/velos.json';
import { c2w, plancher } from './engine/velo';
import { P } from './engine/params';

export type Categorie = 'commuter' | 'folding' | 'cargo' | 'emtb';
export const CATEGORIE_NOM: Record<Categorie, string> = { commuter: 'Hybrid and commuter', folding: 'Folding', cargo: 'Cargo', emtb: 'Electric mountain bike' };

export interface Photo { width: number; height: number; author: string; licence: string; licenceUrl: string; source: string; year: string; note: string | null }
export interface Velo {
  slug: string; brand: string; model: string; version: string; category: Categorie;
  priceGBP: number; /** Who prints the price: the maker's UK site, a UK dealer, or the cycling press. */ priceKind: 'maker' | 'dealer' | 'press'; priceSource: string; priceNote: string; /** Month of a price more than six months old: shown next to the figure, never ranked nor compared. */ priceSeen: string | null; offerGBP: number | null;
  motor: string; torqueNm: number | null; batteryWh: number | null; batteryMaxWh: number | null;
  rangeMiles: number | null; /** Battery the range claim is for. */ rangeWh: number | null;
  weightKg: number | null; weightNote: string | null; maxKg: number | null; lowStep: boolean; drive: string;
  /** 250 W rated: printed for the bike, printed by the motor's maker, or not printed on the page we read. */ eapc: 'stated' | 'motor' | 'plate';
  specUrl: string; specRead: string; photo: Photo;
}
export const VELOS_BRUTS = raw as unknown as Velo[];
export const nomVelo = (v: Velo) => `${v.brand} ${v.model}`;
/** Short shape used by the budget tool: bikes with a current price only. */
export const VELOS = VELOS_BRUTS.filter((v) => !v.priceSeen).map((v) => ({ slug: v.slug, nom: nomVelo(v), prix: v.priceGBP, categorie: v.category, wh: v.batteryWh }));
export const velo = (slug: string) => { const v = VELOS_BRUTS.find((x) => x.slug === slug); if (!v) throw new Error(`unknown bike ${slug}`); return v; };
export const photoVelo = (v: Velo, petit = false) => `/photos/velos/${petit ? 'thumb/' : ''}${v.slug}.webp`;
export const altVelo = (v: Velo) => `${nomVelo(v)} e-bike${v.photo.note ? `, ${v.photo.note}` : ''}`;
export const gbpRond = (n: number) => `£${Math.round(n).toLocaleString('en-GB')}`;
/** Price in a sentence or a table, with its month when it is old. */
export const prixVu = (v: Velo) => `${gbpRond(v.priceGBP)}${v.priceSeen ? ` (price seen in ${v.priceSeen})` : ''}`;

export const EAPC_TEXTE: Record<Velo['eapc'], string> = {
  stated: '250 W rated, printed for this bike',
  motor: '250 W rated and help to 15.5 mph, printed by Bosch for this motor',
  plate: 'rated watts not printed on the page we read: check the plate on the frame',
};

/** Cycle to Work cost of a bike for an employee in England: the shortest hire that leaves the pay above the minimum wage. */
export function coutC2W(v: Velo, salaire: number = P.exemple.valeurs.salaire) {
  const duree = [12, 18, 24].find((d) => plancher({ salaire, mensuel: v.priceGBP / d, heures: P.exemple.valeurs.heures }).ok) ?? 24;
  const rendu = c2w({ prix: v.priceGBP, salaire, duree });
  return { duree, rendu: rendu.net, garde: c2w({ prix: v.priceGBP, salaire, duree, rachatMois: 48 }).final, mois: rendu.netMensuel, economie: rendu.economie };
}

/** Median Wh a mile implied by the makers' best-case range claims (battery ÷ claimed miles). */
const ratios = VELOS_BRUTS.filter((v) => v.rangeWh && v.rangeMiles).map((v) => v.rangeWh! / v.rangeMiles!).sort((a, b) => a - b);
export const WH_MILE = Math.round(ratios[Math.floor((ratios.length - 1) / 2)] * 10) / 10;
export const WH_MILE_N = ratios.length;

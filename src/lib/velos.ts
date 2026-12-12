/** E-bike models with a sheet: maker's figures read on the official page (data/velos.json), photo under a free licence. */
import raw from '../data/velos.json';

export type Categorie = 'commuter' | 'folding' | 'cargo' | 'emtb' | 'budget' | 'kit' | 'road';
export const CATEGORIE_NOM: Record<Categorie, string> = { commuter: 'Hybrid and commuter', folding: 'Folding', cargo: 'Cargo', emtb: 'Electric mountain bike', budget: 'Under £1,200', kit: 'Conversion kit', road: 'Road and gravel' };

export interface Photo { file: string; width: number; height: number; alt: string; author: string; licence: string; licenceUrl: string; source: string; year?: string | null }
export interface Velo {
  slug: string; brand: string; model: string; version: string; category: Categorie;
  priceGBP: number | null; priceNote: string; motor: string | null; powerW: number | null; torqueNm: number | null;
  batteryWh: number | null; rangeClaim: string | null; rangeMiles: number | null; weightKg: number | null; weightNote: string | null;
  chargeHours: string | null; throttle: boolean | null; drive: string | null; frame: string | null; specUrl: string; specRead: string; photo: Photo;
}
export const VELOS_BRUTS = raw as unknown as Velo[];
/** Short shape used by the tools. */
export const VELOS = VELOS_BRUTS.map((v) => ({ slug: v.slug, nom: `${v.brand} ${v.model}`, prix: v.priceGBP, categorie: v.category, wh: v.batteryWh }));
export const velo = (slug: string) => { const v = VELOS_BRUTS.find((x) => x.slug === slug); if (!v) throw new Error(`unknown bike ${slug}`); return v; };

/** Median Wh a mile implied by the makers' best-case range claims (battery ÷ claimed miles). */
const ratios = VELOS_BRUTS.filter((v) => v.batteryWh && v.rangeMiles && v.category !== 'kit').map((v) => v.batteryWh! / v.rangeMiles!).sort((a, b) => a - b);
export const WH_MILE = ratios.length ? Math.round(ratios[Math.floor((ratios.length - 1) / 2)] * 10) / 10 : 10;
export const WH_MILE_N = ratios.length;

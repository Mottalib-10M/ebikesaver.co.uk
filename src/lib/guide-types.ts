/**
 * One page = ONE data file in `src/content/pages/`: text, FAQ, the calculator settings and links.
 * Routes, menus, footer, sitemap, schemas and sources are read from it.
 */
import type { Params } from './engine/params';

export type Lang = 'en';
export type Group = 'c2w' | 'rules' | 'costs' | 'types' | 'models' | 'brands' | 'duels';
export interface FAQ { q: string; a: string }

/** Writing tools passed to every page body: internal links, tables, the engine. */
export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  num: (n: number, decimals?: number) => string;
  /** A computed amount, whole pounds ("£8,009"). */
  gbp: (n: number) => string;
  /** A price in pence ("32.69p"). */
  p: (n: number) => string;
  /** A share as a percentage ("28%"). */
  pc: (x: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  src: (key: string, text?: string) => string;
  P: Params;
  M: typeof import('./engine/index');
  today: string;
}

/** Calculator settings for a page. */
export type Outil = import('../components/ps/VeloTool').Opts;

export interface PageText {
  slug: string;
  nav: string;
  card: string;
  /** 50 to 60 characters, key term first, year included (RECETTE §11). */
  title: string;
  /** 150 to 160 characters. */
  description: string;
  h1: string;
  intro: (h: Helpers) => string;
  /** Quotable block: ONE paragraph of at least 120 words (RECETTE §21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}

export interface PageDef {
  id: string;
  group: Group;
  order: number;
  /** The page's calculator. */
  outil?: Outil;
  /** Model sheet: the bike shown (data/velos.json). */
  velo?: string;
  /** Written duel of two bikes. */
  duel?: [string, string];
  /** Written duel: who each bike suits, in the same order. */
  pour?: [string, string];
  /** Photo cards of a type of bike, or under a price. */
  grille?: { brand?: string; cat?: import('./velos').Categorie; max?: number; /** Other selection: low frame, at most so many kilos, at least so many Wh, named bikes. */ low?: boolean; maxKg?: number; minWh?: number; only?: string[]; sort?: 'price' | 'battery' | 'weight' };
  /** Brand page: every range of the maker with its starting price, beyond the bikes we can show. */
  gamme?: { url: string; source: string; lignes: Array<[nom: string, prix: number, usage: string]> };
  /** Content shown in full on the page, above the folded background text. */
  visible?: (h: Helpers) => string;
  /** Whole catalogue, or the "your own duel" tool. */
  vue?: 'catalogue' | 'comparer';
  /** Worked cases, then a link to the calculator with the page's values in its address. */
  cas?: { liste: (h: Helpers) => Array<{ titre: string; reponse: string; detail: string }>; outil: string; params: string; texte: string };
  related: string[];
  sources: string[];
  en: PageText;
}
export const defineGuide = (g: PageDef): PageDef => g;

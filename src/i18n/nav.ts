import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[]; sub?: string }
const CORE: Record<string, string> = { home: 'E-bikes and Cycle to Work', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' };
/** Menu labels: one or two words (§10.3), each section with a short line saying what is in it. */
const GROUP_LABEL: Record<Group, string> = { c2w: 'Cycle to Work', rules: 'Rules', costs: 'Costs', types: 'Types', models: 'E-bikes', brands: 'Brands', duels: 'Duels' };
const GROUP_SUB: Record<Group, string> = { c2w: 'Saving, end fee, Scotland', rules: 'Is it legal? Throttle, insurance', costs: 'Grants, finance, charging', types: 'Folding, cargo, mountain', models: 'Photos, prices, comparisons', brands: 'Bikes by maker', duels: 'Two bikes compared' };
const GROUP_LONG: Record<Group, string> = { c2w: 'Cycle to Work scheme', rules: 'E-bike rules and insurance', costs: 'Running costs', types: 'E-bikes by type', models: 'E-bike models', brands: 'E-bikes by brand', duels: 'Two bikes compared' };
export const label = (id: string, _lang: Locale = 'en') => CORE[id] ?? pageById(id)?.en.nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
/** Short menu only: pages a first-time visitor rarely needs stay in the footer (testers, tour 03: menu too long). */
const HORS_MENU = (p: { id: string; group: Group; velo?: string }) => p.group === 'duels' || p.group === 'brands' || !!p.velo || ['cycle-to-work-2027', 'long-range-electric-bike', 'lightweight-electric-bike', 'electric-tricycle', 'best-electric-bike-under-3000'].includes(p.id);
const inGroup = (g: Group, lang: Locale, court = false) => PAGES.filter((p) => p.group === g && !(court && HORS_MENU(p))).sort((a, b) => a.order - b.order).map((p) => link(p.id, lang));
export const navCategories = (lang: Locale, court = true): NavCategory[] => GROUPS.map((g) => ({ label: (court ? GROUP_LABEL : GROUP_LONG)[g], sub: GROUP_SUB[g], links: inGroup(g, lang, court) })).filter((c) => c.links.length);
export const navDirect = (lang: Locale): NavLink[] => [link('about', lang)];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];

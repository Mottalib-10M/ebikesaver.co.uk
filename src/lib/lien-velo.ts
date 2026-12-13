/** Address of a bike: its own sheet if there is one, otherwise its card (opened) in "All e-bikes". */
import { route, ROUTES } from '../i18n/routes';
import type { Velo } from './velos';
export const aFiche = (v: Velo) => ROUTES.some((r) => r.id === v.slug);
export const hrefVelo = (v: Velo) => (aFiche(v) ? route(v.slug, 'en') : `${route('electric-bikes', 'en')}#${v.slug}`);

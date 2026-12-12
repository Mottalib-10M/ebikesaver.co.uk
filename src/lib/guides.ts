/** Directory of pages: each file in `src/content/pages/` is loaded here. */
import type { PageDef, Group } from './guide-types';
const mods = import.meta.glob<{ default: PageDef }>('../content/pages/*.ts', { eager: true });
export const PAGES: PageDef[] = Object.entries(mods)
  .map(([file, m]) => {
    const g = m.default;
    const base = file.replace(/^.*content\/pages\//, '').replace(/\.ts$/, '').replace('/', '-');
    if (g.id !== base) throw new Error(`${file}: id « ${g.id} » ≠ file name`);
    return g;
  })
  .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
export const GROUPS: Group[] = ['c2w', 'rules', 'costs', 'types', 'models'];
export const pageById = (id: string) => PAGES.find((p) => p.id === id);

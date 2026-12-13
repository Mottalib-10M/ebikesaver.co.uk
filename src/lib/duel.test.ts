import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { VELOS_BRUTS, velo, coutC2W } from './velos';
import { avances, indecis, pourQui, proches, charge, rangs } from './duel';
import { plancher } from './engine/velo';
const a = velo('brompton-electric-g-line'), b = velo('uto-pro20');
describe('duel', () => {
  it('decides a criterion only with two figures clearly apart', () => {
    expect(avances(a, b).find((x) => x.id === 'price')!.v.slug).toBe('uto-pro20');
    expect(avances(a, b).some((x) => x.id === 'torque')).toBe(false); // Brompton prints no torque
    expect(indecis(a, b).join()).toContain('battery (almost the same)');
    expect(avances(a, b)).toHaveLength(avances(b, a).length);
    expect(pourQui(b, a)).toContain('price comes first');
  });
  it('never advises carrying a heavy bike, nor long rides on a small gap', () => {
    for (const x of VELOS_BRUTS) for (const y of VELOS_BRUTS) if (x !== y) {
      const t = pourQui(x, y);
      if (t.includes('carry the bike')) expect(x.weightKg!, `${x.slug} / ${y.slug}`).toBeLessThanOrEqual(22);
      if (t.includes('fewer charges')) { expect(x.batteryWh!).toBeGreaterThanOrEqual(500); expect((x.batteryWh! - y.batteryWh!) / x.batteryWh!, `${x.slug} / ${y.slug}`).toBeGreaterThanOrEqual(0.15); }
    }
    expect(pourQui(velo('uto-pro20'), velo('tenways-cgo009'))).not.toContain('charges');
  });
  it('an offer that turns the prices round leaves price undecided', () => {
    const t = velo('tern-gsd-s10'), x = velo('benno-boost-evo-6');
    expect(avances(t, x).some((y) => y.id === 'price')).toBe(false); expect(indecis(t, x).join()).toContain('offers');
  });
  it('an old price is never ranked nor compared', () => {
    const u = velo('urban-arrow-family'), g = velo('gazelle-makki-load');
    expect(avances(u, g).some((x) => x.id === 'price')).toBe(false); expect(indecis(u, g).join()).toContain('not a current price');
    for (const v of VELOS_BRUTS.filter((x) => x.priceSeen)) expect(rangs(v).some((r) => r.texte.startsWith('Price'))).toBe(false);
  });
  it('keeps the same type first among close bikes', () => expect(proches(a).slice(0, 2).every((v) => v.category === 'folding')).toBe(true));
  it('load is what the maximum weight leaves', () => expect(charge(velo('tern-quick-haul-p9'))).toBe(127));
});
describe('catalogue', () => {
  it('every bike has a price, a source, a credit and its two photos', () => {
    for (const v of VELOS_BRUTS) {
      expect(v.priceGBP, v.slug).toBeGreaterThan(500);
      expect(v.specUrl, v.slug).toMatch(/^https:/); expect(v.photo.author, v.slug).toBeTruthy();
      expect(existsSync(`public/photos/velos/${v.slug}.webp`) && existsSync(`public/photos/velos/thumb/${v.slug}.webp`), v.slug).toBe(true);
    }
  });
  it('the worked Cycle to Work example never breaks the minimum wage', () => {
    for (const v of VELOS_BRUTS) { const c = coutC2W(v); expect(plancher({ salaire: 32000, mensuel: v.priceGBP / c.duree, heures: 37.5 }).ok, v.slug).toBe(true); expect(c.garde).toBeGreaterThan(c.rendu); }
  });
});

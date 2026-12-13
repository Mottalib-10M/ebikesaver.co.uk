import { describe, it, expect } from 'vitest';
import { AIDES, aidesPour, ZONE_NOM } from './aides';
import { mensualite } from './engine/velo';

describe('help by situation and place', () => {
  const ids = (s: Parameters<typeof aidesPour>[0], z: Parameters<typeof aidesPour>[1]) => aidesPour(s, z).map((a) => a.id);
  it('retired in Scotland: the fund through organisations first, the closed loan last', () => expect(ids('sans', 'ecosse')).toEqual(['ecosse-caf', 'ecosse-pret']));
  it('sole trader in Bristol: the grant before the trial', () => expect(ids('indep', 'bristol')).toEqual(['bristol-cargo', 'bristol-trial']));
  it('Northern Ireland: nothing found', () => expect(ids('sans', 'ni')).toEqual([]));
  it('Greater Manchester: the closed voucher is never shown as open', () => expect(aidesPour('sans', 'gm').map((a) => a.etat)).toEqual(['open', 'closed']));
  it('every zone has a name and every link is https', () => AIDES.forEach((a) => { a.zones.forEach((z) => expect(ZONE_NOM[z]).toBeTruthy()); expect(a.url).toMatch(/^https:/); }));
});
describe('credit', () => {
  it('matches the representative example printed by Tredz: £4,255.52, 36 months, 14.9% APR = £145.38', () => expect(mensualite(4255.52, 36, 14.9)).toBeCloseTo(145.38, 0));
  it('matches V12 at 0%: £1,100 over 18 months = £61.11', () => expect(mensualite(1100, 18, 0)).toBeCloseTo(61.11, 2));
});

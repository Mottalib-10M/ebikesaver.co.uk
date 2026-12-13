/** Reference cases worked by hand from the 2026 to 2027 rates (HMRC rates and thresholds for employers). */
import { describe, it, expect } from 'vitest';
import { impot, ni, pret, c2w, tauxRachat, plancher, verifEapc, prixMax, reste, trajet, coutCharge, allocation } from './velo';

describe('income tax and NI 2026 to 2027', () => {
  it('basic rate taxpayer, £32,000', () => {
    expect(impot(32000)).toBeCloseTo(3886, 2);
    expect(ni(32000)).toBeCloseTo(1554.4, 2);
  });
  it('higher rate and the upper earnings limit', () => {
    expect(impot(60000)).toBeCloseTo(37700 * 0.2 + (60000 - 50270) * 0.4, 2);
    expect(ni(60000)).toBeCloseTo((50270 - 12570) * 0.08 + (60000 - 50270) * 0.02, 2);
  });
  it('Personal Allowance taper above £100,000', () => {
    expect(allocation(110000)).toBe(7570);
    expect(allocation(125140)).toBe(0);
    expect(impot(110000)).toBeCloseTo(33432, 2);
  });
  it('Scottish bands, £32,000', () => {
    expect(impot(32000, 'ecosse')).toBeCloseTo(3967 * 0.19 + (16956 - 3967) * 0.2 + (19430 - 16956) * 0.21, 2);
  });
  it('student loan Plan 2', () => {
    expect(pret(32000, 'plan2')).toBeCloseTo((32000 - 29385) * 0.09, 2);
    expect(pret(20000, 'plan2')).toBe(0);
  });
});

describe('Cycle to Work', () => {
  it('basic rate saves 28%, not the 32% of the 2019 guidance', () => {
    const r = c2w({ prix: 2000, salaire: 32000 });
    expect(r.economie).toBeCloseTo(560, 2);
    expect(r.net).toBeCloseTo(1440, 2);
    expect(r.pct).toBeCloseTo(0.28, 4);
  });
  it('higher rate saves 42%', () => {
    expect(c2w({ prix: 2000, salaire: 60000 }).economie).toBeCloseTo(840, 2);
  });
  it('the 60% zone between £100,000 and £125,140', () => {
    expect(c2w({ prix: 2000, salaire: 110000 }).economie).toBeCloseTo(1240, 2);
  });
  it('Scotland intermediate rate: 21% + 8%', () => {
    expect(c2w({ prix: 2000, salaire: 32000, nation: 'ecosse' }).economie).toBeCloseTo(580, 2);
  });
  it('Plan 2 student loan adds 9% above the threshold', () => {
    expect(c2w({ prix: 2000, salaire: 32000, pret: 'plan2' }).economie).toBeCloseTo(740, 2);
  });
  it('18-month hire spreads the sacrifice over 1.5 years', () => {
    const r = c2w({ prix: 3000, salaire: 32000, duree: 18 });
    expect(r.sacrificeAn).toBeCloseTo(2000, 2);
    expect(r.economie).toBeCloseTo(840, 2);
  });
  it('end-of-hire value from EIM21667a', () => {
    expect(tauxRachat(2000, 12)).toBe(0.25);
    expect(tauxRachat(400, 12)).toBe(0.18);
    expect(tauxRachat(2000, 48)).toBe(0.07);
    expect(tauxRachat(400, 60)).toBe(0);
    expect(c2w({ prix: 2000, salaire: 32000, rachatMois: 12 }).final).toBeCloseTo(1940, 2);
  });
  it('minimum wage floor', () => {
    const p = plancher({ salaire: 25000, mensuel: 2000 / 12, heures: 37.5 });
    expect(p.ok).toBe(false);
    expect(p.maxMensuel).toBeCloseTo((25000 - 12.71 * 1950) / 12, 2);
    expect(plancher({ salaire: 32000, mensuel: 2000 / 12, heures: 37.5 }).ok).toBe(true);
  });
  it('budget gives back the price', () => {
    const m = prixMax(1440, { salaire: 32000 });
    expect(Math.abs(m - 2000)).toBeLessThanOrEqual(1);
  });
  it('mid-hire stop', () => {
    const r = reste({ prix: 1200, duree: 12, mois: 4, salaire: 32000 });
    expect(r.brut).toBeCloseTo(800, 2);
    expect(r.siPrelevement).toBeCloseTo(576, 2);
  });
});

describe('EAPC', () => {
  it('a 250 W pedelec cutting at 15.5 mph is an EAPC', () => {
    expect(verifEapc({ watts: 250, mph: 15.5, pedales: true, accel: 'aucun', age: 30 }).statut).toBe('eapc');
    expect(verifEapc({ watts: 250, mph: 15.5, pedales: true, accel: 'marche', age: 30 }).statut).toBe('eapc');
  });
  it('a full throttle needs approval', () => {
    expect(verifEapc({ watts: 250, mph: 15.5, pedales: true, accel: 'complet', age: 30 }).statut).toBe('approbation');
    expect(verifEapc({ watts: 250, mph: 15.5, pedales: true, accel: 'complet', approuve: true, age: 30 }).statut).toBe('eapc');
  });
  it('over 250 W or above 15.5 mph is a motor vehicle', () => {
    expect(verifEapc({ watts: 500, mph: 15.5, pedales: true, accel: 'aucun', age: 30 }).statut).toBe('moteur');
    expect(verifEapc({ watts: 500, mph: 15.5, pedales: true, accel: 'complet', age: 30 }).raisons).toHaveLength(2);
    expect(verifEapc({ watts: 250, mph: 20, pedales: true, accel: 'aucun', age: 30 }).statut).toBe('moteur');
    expect(verifEapc({ watts: 250, mph: 15.5, pedales: true, accel: 'aucun', horsRoute: true, age: 30 }).statut).toBe('moteur');
  });
  it('under 14', () => {
    expect(verifEapc({ watts: 250, mph: 15.5, pedales: true, accel: 'aucun', age: 13 }).ageOk).toBe(false);
  });
});

describe('commute and charging', () => {
  it('car fuel per mile and yearly miles', () => {
    const t = trajet({ distance: 5, jours: 4, mpg: 45, pLitre: 153.62, parking: 0, whMile: 10, elecP: 32.69 });
    expect(t.miles).toBeCloseTo(5 * 2 * 4 * 46.4, 4);
    expect(t.voiture).toBeCloseTo(t.miles * (153.62 * 4.54609 / 45) / 100, 4);
    expect(t.velo).toBeCloseTo(t.miles * 0.01 * 0.3269, 4);
  });
  it('a 500 Wh charge', () => {
    expect(coutCharge(500, 32.69)).toBeCloseTo(16.345, 3);
  });
});

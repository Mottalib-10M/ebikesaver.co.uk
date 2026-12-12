import { defineGuide } from '../../lib/guide-types';
import { WH_MILE, WH_MILE_N, VELOS_BRUTS } from '../../lib/velos';

export default defineGuide({
  id: 'electric-bike-battery',
  group: 'costs',
  order: 30,
  outil: { mode: 'autonomie' },
  related: ['e-bike-charging-cost', 'best-electric-bike', 'e-bike-vs-car', 'electric-bike-laws-uk'],
  sources: ['ofgem', 'lfb', 'eapcFiche'],
  en: {
    slug: 'electric-bike-battery',
    nav: 'Battery and range',
    card: 'How far a battery goes: watt-hours divided by what you use a mile, with the makers\' own claims compared.',
    title: 'Electric Bike Battery UK 2026: Range per Wh, Claims',
    description: 'Electric bike battery and range: miles from a 400, 500 or 750 Wh battery, the Wh per mile the makers\' own claims imply, and what cuts range in winter.',
    h1: 'Electric bike battery: how far does a charge go?',
    intro: () => `To estimate your electric bike battery range, type the battery size and the energy you use a mile. The calculator gives the range, and the range at heavier use.`,
    resume: (h) => `Range is the battery's energy divided by what you use a mile. The battery's energy, in watt-hours, is on its label; use per mile depends on you, the bike, the weather and the assist level, which is why makers' range claims come with wide brackets. Dividing each maker's battery by its own best-case claim, for the ${WH_MILE_N} models on this site that publish both, gives a median of ${h.num(WH_MILE, 1)} Wh a mile. At that figure a 500 Wh battery goes about ${h.num(500 / WH_MILE)} miles, a 625 Wh battery ${h.num(625 / WH_MILE)}. A rider who uses the highest assist level up a long hill can use two to three times as much, so plan on half the claim for a demanding commute. Lithium-ion cells also give less in the cold, and lose capacity slowly with age and number of charges. The law caps the motor at ${h.P.eapc.watts} W of continuous rated power and the help at ${h.P.eapc.mph} mph, but it says nothing about battery size.`,
    faqs: (h) => [
      { q: 'How long does an e-bike battery last?', a: 'Makers usually express it in charge cycles and warranty years rather than miles; capacity falls gradually rather than stopping. Store it part-charged in a cool, dry place over winter and avoid leaving it empty. Check the length of the battery warranty in writing.' },
      { q: 'Can I fit a bigger battery?', a: 'Only one the maker approves for that bike and motor, charged with the charger supplied or one the maker recommends, as the London Fire Brigade advises. A larger battery from the same maker, where offered, keeps the bike within its approval and its warranty terms.' },
      { q: 'Does a bigger battery make the bike illegal?', a: `No. The EAPC rules limit the motor (${h.P.eapc.watts} W continuous) and the assisted speed (${h.P.eapc.mph} mph), not the battery. A bigger battery gives more range and more weight; the motor's help still stops at the same speed, and the rated power on the plate does not change.` },
      { q: 'Is it worth carrying a spare battery?', a: 'For a long tour, perhaps. For commuting, charging at home or at work is lighter and cheaper. A spare adds weight and cost, and it has to be charged and stored safely like the main one. Most commuters ride a week on one charge.' },
    ],
    body: (h) => {
      const rows = VELOS_BRUTS.filter((v) => v.batteryWh && v.rangeMiles && v.category !== 'kit').map((v) => [h.a(v.slug, `${v.brand} ${v.model}`), `${h.num(v.batteryWh!)} Wh`, `${h.num(v.rangeMiles!)} miles`, `${h.num(v.batteryWh! / v.rangeMiles!, 1)} Wh`]);
      return `<h2>Electric bike battery and range: the makers' own claims</h2>
${rows.length ? h.table(['Model', 'Battery', 'Best-case range claimed', 'Implied use a mile'], rows, 'Each maker\'s battery and highest range claim, read on its own page (dates on the model sheets).', ['l', 'r', 'r', 'r']) : ''}
<p>These are the makers' figures, in their own test conditions, usually the lowest assist level on flat ground. They are useful to compare bikes with one another, not to predict your commute.</p>
<h2>Range by battery and use</h2>
${h.table(['Battery', 'At 10 Wh a mile', 'At 15 Wh', 'At 20 Wh', 'At 25 Wh'], [300, 400, 500, 625, 750].map((w) => [`${w} Wh`, ...[10, 15, 20, 25].map((u) => `${h.num(w / u)} miles`)]), 'Range = battery ÷ energy used a mile.', ['l', 'r', 'r', 'r', 'r'])}
<h2>Looking after the battery</h2>
<p>Charge with the maker's charger, on a hard surface, away from the front door and escape routes, and not while you sleep. Do not leave a battery in a freezing shed; bring it in to charge at room temperature. The London Fire Brigade adds that a battery that has been dropped or damaged should not be used or charged. What a charge costs: ${h.a('e-bike-charging-cost', 'charging cost')}. Comparing models: ${h.a('best-electric-bike', 'the comparison')}.</p>`;
    },
  },
});

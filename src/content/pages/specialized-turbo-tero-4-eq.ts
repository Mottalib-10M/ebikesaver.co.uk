import { defineGuide } from '../../lib/guide-types';
import { tableSalaires } from '../../lib/blocs';
import { velo } from '../../lib/velos';
const V = velo('specialized-turbo-tero-4-eq');

export default defineGuide({
  id: 'specialized-turbo-tero-4-eq',
  group: 'models',
  order: 40,
  velo: V.slug,
  outil: { mode: 'c2w', prix: V.priceGBP!, modele: 'Specialized Turbo Tero 4.0 EQ' },
  related: ['electric-hybrid-bike', 'e-bike-vs-car', 'cycle-to-work-ownership-fee', 'electric-bike-battery'],
  sources: ['taux', 'eim21667a', 'ofgem'],
  en: {
    slug: 'specialized-turbo-tero-4-eq',
    nav: 'Specialized Turbo Tero 4.0 EQ',
    card: 'Equipped commuter with rack and mudguards: £2,999, 710 Wh, 250 W, 25.6 kg.',
    title: 'Specialized Turbo Tero 4.0 EQ UK 2026: Price, Real Cost',
    description: 'Specialized Turbo Tero 4.0 EQ in the UK: £2,999, 250 W motor, 710 Wh battery, up to 86 miles claimed, 25.6 kg with rack, and its real Cycle to Work cost.',
    h1: 'Specialized Turbo Tero 4.0 EQ: price and real cost',
    intro: (h) => `For the Specialized Turbo Tero 4.0 EQ, the calculator holds the UK list price, ${h.gbp(V.priceGBP!)}. Type your salary and see what the Tero costs you on the scheme, fee to keep it included if you choose.`,
    resume: (h) => {
      const r = h.M.c2w({ prix: V.priceGBP!, salaire: 32000, rachatMois: 48 });
      return `The Turbo Tero 4.0 EQ is the equipped version of Specialized's all-round e-bike: a hardtail with a short suspension fork, 29-inch wheels, a rack and mudguards, sold at ${h.gbp(V.priceGBP!)} on Specialized's UK site, the step-through version at the same price. It is one of the few models on this site whose page states a ${V.powerW} W nominal motor, the Specialized 2.0 with ${V.torqueNm} Nm. The ${V.batteryWh} Wh battery is large for a commuter; Specialized claims up to 86 miles or 6.5 hours in Eco mode, which works out at about ${h.num(V.batteryWh! / V.rangeMiles!, 1)} Wh a mile at best. It weighs ${V.weightKg} kg in size MD. For a basic rate taxpayer on ${h.gbp(32000)}, the Tero costs ${h.gbp(h.M.c2w({ prix: V.priceGBP!, salaire: 32000 }).net)} through Cycle to Work, and ${h.gbp(r.final)} if kept after a four-year extended hire at HMRC's value. A full charge costs about ${h.num(h.M.coutCharge(V.batteryWh!), 1)}p at the price cap. On a commute of five miles each way that is roughly one charge a week, so the running cost is a few pounds a year, far below the fuel of the car it replaces.`;
    },
    faqs: (h) => [
      { q: 'Is the Turbo Tero a good commuter?', a: 'It comes with a rack and mudguards, and a battery large enough for a week of short rides. At 25.6 kg it is heavy to carry upstairs. Its 710 Wh battery covers many commutes between charges, and Specialized states a 250 W nominal motor, which is the legal limit for an EAPC.' },
      { q: 'How often will I charge it?', a: `With ${V.batteryWh} Wh and a commute of 5 miles each way, perhaps once a week at moderate assist. Use the ${'battery'} page with your own use per mile. Riding at higher assist levels or on hilly routes means charging more often; topping up a part-charged battery does no harm.` },
      { q: 'Is there a step-through Tero?', a: 'Yes, the Turbo Tero 4.0 EQ Step-Through is listed at the same price on Specialized UK. It has the same motor and battery, so its Cycle to Work cost is the same; choose the frame you find easier to get on with a bag or in work clothes.' },
    ],
    body: (h) => `<h2>What the Tero costs you, by salary</h2>
${tableSalaires(h, V.priceGBP!, `Turbo Tero 4.0 EQ at ${h.gbp(V.priceGBP!)}, 12-month hire, England, Wales or Northern Ireland, ${h.P.taxYear}, before any end-of-hire fee.`, 'ruk', 'aucun', [24000, 32000, 45000, 60000, 110000])}
<h2>Against the car</h2>
<p>On a commute of 5 miles each way, four days a week, a 45 mpg petrol car burns fuel worth several hundred pounds a year at ${h.P.carburant.essence}p a litre; the Tero's electricity for the same miles costs a few pounds. The ${h.a('e-bike-vs-car', 'commute calculator')} does it with your figures.</p>
<h2>End of the hire</h2>
<p>HMRC's value for a ${h.gbp(V.priceGBP!)} bike is ${h.gbp(V.priceGBP! * h.P.c2w.rachat.plus500[0])} at one year and ${h.gbp(V.priceGBP! * h.P.c2w.rachat.plus500[4])} at four. See ${h.a('cycle-to-work-ownership-fee', 'the ownership fee')} and other ${h.a('electric-hybrid-bike', 'hybrid and commuter e-bikes')}.</p>`,
  },
});

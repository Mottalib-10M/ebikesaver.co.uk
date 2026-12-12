import { defineGuide } from '../../lib/guide-types';
import { tableSalaires } from '../../lib/blocs';
import { velo } from '../../lib/velos';
const V = velo('tern-gsd-s10');

export default defineGuide({
  id: 'tern-gsd-s10',
  group: 'models',
  order: 20,
  velo: V.slug,
  outil: { mode: 'c2w', prix: V.priceGBP!, modele: 'Tern GSD S10' },
  related: ['cargo-bike', 'e-bike-vs-car', 'cycle-to-work-higher-rate', 'electric-bike-insurance'],
  sources: ['taux', 'eim21667a', 'carburant'],
  en: {
    slug: 'tern-gsd-s10',
    nav: 'Tern GSD S10',
    card: 'The compact longtail cargo bike with a Bosch Cargo Line motor: £5,900, 545 Wh, 210 kg maximum.',
    title: 'Tern GSD S10 UK 2026: Price, Range, Real Cycle to Work Cost',
    description: 'Tern GSD S10 cargo e-bike in the UK: £5,900, Bosch Cargo Line with 85 Nm, 545 Wh battery, 28 to 61 miles claimed, 210 kg maximum, real Cycle to Work cost.',
    h1: 'Tern GSD S10: price and real cost on Cycle to Work',
    intro: (h) => `For the Tern GSD S10, the calculator holds Tern's UK price, ${h.gbp(V.priceGBP!)}. A dearer bike makes the scheme's saving larger in pounds: type your salary.`,
    resume: (h) => {
      const r = h.M.c2w({ prix: V.priceGBP!, salaire: 32000, duree: 18 }); const hi = h.M.c2w({ prix: V.priceGBP!, salaire: 60000, duree: 18 });
      return `The GSD is Tern's compact longtail: a cargo bike with small wheels and a long rear rack for children, shopping or other loads, with a maximum gross vehicle weight of 210 kg, rider included. The S10 version on Tern's UK site costs ${h.gbp(V.priceGBP!)}, with a Bosch Cargo Line motor giving ${V.torqueNm} Nm, a ${V.batteryWh} Wh battery and a Shimano Deore 10-speed drive; Tern claims 28 to 61 miles on one battery and up to 122 with a second. It weighs ${h.num(V.weightKg!, 1)} kg, which Tern says may not include the racks and mudguards. This is the kind of bike that replaces a second car, and where the Cycle to Work scheme saves the most in pounds: on an eighteen-month hire it costs a basic rate taxpayer on ${h.gbp(32000)} about ${h.gbp(r.net)}, and a higher rate taxpayer on ${h.gbp(60000)} about ${h.gbp(hi.net)}. The monthly sacrifice, ${h.gbp(V.priceGBP! / 18)}, must leave pay above the minimum wage. At the end of the hire, HMRC accepts a value of a quarter of the price after one year or 7% after four, which is why an extended hire matters most on a bike this dear.`;
    },
    faqs: (h) => [
      { q: 'Can I get a £5,900 cargo bike on Cycle to Work?', a: `Yes if your employer uses a provider authorised by the FCA and sets no lower cap. For tax there is no limit. The monthly amount is large, so an 18-month hire is common. Check that the sacrifice leaves your pay above the minimum wage.` },
      { q: 'Is the GSD legal as an e-bike in the UK?', a: 'Tern gives an assisted top speed of 25 km/h for Europe, which is the UK\'s 15.5 mph, and no throttle is mentioned. Check the rated power on the frame plate: the law looks at the continuous rating, not the torque.' },
      { q: 'Does a cargo bike need insurance?', a: 'Not by law if it is a legal e-bike. With children and a bike of this value on board, theft and liability cover are worth pricing. On Cycle to Work, the payments continue after a theft, which makes cover more important for a bike of this price.' },
    ],
    body: (h) => `<h2>What the GSD costs you, by salary</h2>
${tableSalaires(h, V.priceGBP!, `Tern GSD S10 at ${h.gbp(V.priceGBP!)}, 12-month hire, England, Wales or Northern Ireland, ${h.P.taxYear}, before any end-of-hire fee.`, 'ruk', 'aucun', [30000, 40000, 55000, 70000, 110000])}
<h2>Against a second car</h2>
<p>A family that drops a second car on school and shopping runs saves its fuel, at ${h.P.carburant.essence}p a litre this week, and the insurance, tax and MOT the fuel figure leaves out. The ${h.a('e-bike-vs-car', 'car comparison')} takes your distance and days. Electricity for the GSD is small: a full charge of its ${V.batteryWh} Wh battery costs about ${h.num(h.M.coutCharge(V.batteryWh!), 1)}p at the price cap.</p>
<h2>Keeping it</h2>
<p>HMRC's accepted value is ${h.gbp(V.priceGBP! * h.P.c2w.rachat.plus500[0])} at one year and ${h.gbp(V.priceGBP! * h.P.c2w.rachat.plus500[4])} at four. On a bike this price, the extended hire matters: the gap is over ${h.gbp(V.priceGBP! * (h.P.c2w.rachat.plus500[0] - h.P.c2w.rachat.plus500[4]) - 1)}. More on the ${h.a('cargo-bike', 'cargo bike page')}.</p>`,
  },
});

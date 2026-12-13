import { defineGuide } from '../../lib/guide-types';
import { WH_MILE } from '../../lib/velos';

export default defineGuide({
  id: 'e-bike-charging-cost',
  group: 'costs',
  order: 20,
  outil: { mode: 'charge' },
  related: ['electric-bike-battery', 'e-bike-vs-car', 'cycle-to-work-calculator', 'best-electric-bike'],
  sources: ['ofgem', 'lfb', 'carburant'],
  en: {
    slug: 'e-bike-charging-cost',
    nav: 'Charging cost',
    card: 'A full charge costs pennies: battery size times your unit rate, at the Ofgem cap or your own tariff.',
    title: 'E-Bike Charging Cost UK 2027: Pence per Full Charge',
    description: 'E-bike charging cost in the UK: a full charge of a 500 Wh battery at the Ofgem price cap for January to March 2027, by month and by year, and per mile.',
    h1: 'E-bike charging cost: pence per charge',
    intro: () => `To find your e-bike charging cost, type your battery size and how often you charge it. The calculator starts at the Ofgem price cap for January to March 2027; change it to your own tariff.`,
    resume: (h) => `A battery's size in watt-hours is the energy it holds; divide by 1,000 to get kilowatt-hours, the unit on your electricity bill. A common 500 Wh battery therefore holds half a kilowatt-hour, and a full charge from empty costs half your unit rate: ${h.num(h.M.coutCharge(500), 1)}p at the Ofgem price cap of ${h.p(h.P.energie.elec)} a kWh for ${h.P.energie.periode}, up from ${h.p(h.P.energie.elecAvant)} the quarter before. Charged twice a week all year, that is ${h.gbp(h.M.coutCharge(500) * 104 / 100)}. A small 300 Wh battery on a folding bike costs ${h.num(h.M.coutCharge(300), 1)}p to fill, a large 750 Wh cargo battery ${h.num(h.M.coutCharge(750), 1)}p. The charger turns part of the energy into heat, so the meter records a little more than the battery's size. Per mile, at ${h.num(WH_MILE, 1)} Wh, the median the makers' range claims imply, riding costs ${h.num(WH_MILE / 1000 * h.P.energie.elec, 2)}p. The price cap figures are averages for Great Britain paying by Direct Debit, and Ofgem notes that electricity carries no VAT from October 2026 to June 2027.`,
    faqs: (h) => [
      { q: 'How do I find my battery size in Wh?', a: 'It is printed on the battery or in the manual. If you only see volts and amp-hours, multiply them: 36 V × 14 Ah = 504 Wh. Some makers give the size in the model name or on their spec page; the model sheets on this site repeat what the maker states.' },
      { q: 'Is it cheaper to charge at night?', a: 'Only on a time-of-use tariff such as Economy 7 or a smart tariff. On a standard capped tariff the unit rate is the same all day. Type your night rate in the calculator to see the difference. For a bike the sums are small either way.' },
      { q: 'Can I charge an e-bike at work?', a: 'Many employers allow it; it is their electricity. Ask first, and use only the charger supplied with the bike. Keep to the London Fire Brigade\'s advice there too: the supplied charger, a hard surface, away from exits, and not left unattended. A charge of a 500 Wh battery costs your employer a few pence.' },
      { q: 'Is it safe to leave an e-bike charging overnight?', a: 'The London Fire Brigade says never to leave a battery charging unattended or while you are asleep, never to block an escape route with the bike, and to use the charger supplied or one the maker recommends. Store the bike out of the way of exits too.' },
    ],
    body: (h) => `<h2>Cost of one charge by battery size</h2>
${h.table(['Battery', 'One full charge', 'Two a week for a year', 'Previous quarter'], [300, 400, 500, 625, 750, 1000].map((w) => [`${w} Wh`, `${h.num(h.M.coutCharge(w), 1)}p`, h.gbp(h.M.coutCharge(w) * 104 / 100), `${h.num(h.M.coutCharge(w, h.P.energie.elecAvant), 1)}p`]), `Ofgem price cap, GB average, Direct Debit: ${h.p(h.P.energie.elec)}/kWh for ${h.P.energie.periode}; ${h.p(h.P.energie.elecAvant)} for ${h.P.energie.periodeAvant}.`, ['l', 'r', 'r', 'r'])}
<h2>Why the price changes every quarter</h2>
<p>Ofgem sets the cap on standard variable tariffs each quarter. The unit rate used here is the GB average for ${h.P.energie.periode}; regional rates differ by a few pence, and a fixed tariff has its own price. The cap also has a daily standing charge, which you pay whether or not you charge a bike, so it does not count in the cost of a charge.</p>
<h2>Against a car</h2>
<p>A petrol car at 45 miles per gallon burns ${h.num(h.M.penceMileVoiture(h.P.carburant.essence, 45), 1)}p of fuel a mile at ${h.P.carburant.essence}p a litre; the e-bike's electricity is a small fraction of that. The ${h.a('e-bike-vs-car', 'commute calculator')} turns it into a yearly figure. How far a charge takes you is on the ${h.a('electric-bike-battery', 'battery and range page')}.</p>`,
  },
});

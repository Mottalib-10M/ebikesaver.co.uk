import { defineGuide } from '../../lib/guide-types';
import { tableSalaires } from '../../lib/blocs';
import { velo } from '../../lib/velos';
const V = velo('brompton-electric-g-line');

export default defineGuide({
  id: 'brompton-electric-g-line',
  group: 'models',
  order: 10,
  velo: V.slug,
  outil: { mode: 'c2w', prix: V.priceGBP!, modele: 'Brompton Electric G Line' },
  related: ['folding-electric-bike', 'cycle-to-work-ownership-fee', 'e-bike-charging-cost', 'best-electric-bike'],
  sources: ['taux', 'eim21667a', 'eapcFiche'],
  en: {
    slug: 'brompton-electric-g-line',
    nav: 'Brompton Electric G Line',
    card: 'The folding Brompton with 20-inch wheels and disc brakes: £3,699, 345 Wh, from 19.6 kg.',
    title: 'Brompton Electric G Line UK 2026: Price and Real Cost',
    description: 'Brompton Electric G Line in the UK: £3,699 list price, 345 Wh battery, 20 to 45 miles claimed, from 19.62 kg, and what it costs you through Cycle to Work.',
    h1: 'Brompton Electric G Line: price and real cost',
    intro: (h) => `For the Brompton Electric G Line, the calculator holds the maker's UK price, ${h.gbp(V.priceGBP!)}. Type your salary to see what the G Line costs you through the Cycle to Work scheme.`,
    resume: (h) => {
      const r = h.M.c2w({ prix: V.priceGBP!, salaire: 32000 }); const hi = h.M.c2w({ prix: V.priceGBP!, salaire: 60000 });
      return `The Electric G Line is the largest of Brompton's folding e-bikes: 20-inch wheels with wide tyres, hydraulic disc brakes and a hub motor in the rear wheel, folding down to a package that rolls on its rack. Brompton lists the 4-speed version with the Roller Frame at ${h.gbp(V.priceGBP!)} on its UK site. The battery holds ${V.batteryWh} Wh; the product page claims 20 to 45 miles, while the launch page says up to 55, and neither states the conditions. The bike weighs from ${V.weightKg} kg with its battery, ${'15.7'} kg without, which matters if you carry it up stairs or onto a train. Through the Cycle to Work scheme it would cost a basic rate taxpayer on ${h.gbp(32000)} about ${h.gbp(r.net)} over a twelve-month hire, and a higher rate taxpayer on ${h.gbp(60000)} about ${h.gbp(hi.net)}, before any fee to keep it. Its price is above ${h.gbp(h.P.c2w.limiteFsma)}, so your employer needs a provider authorised by the FCA, which the large schemes are.`;
    },
    faqs: (h) => [
      { q: 'How far does the Brompton Electric G Line go on a charge?', a: `Brompton's product page claims 20 to 45 miles from its ${V.batteryWh} Wh battery, its G Line launch page up to 55 miles. Our range page shows what ${V.batteryWh} Wh gives at heavier use. Hills, cold weather and the higher assist levels shorten it.` },
      { q: 'Is the G Line legal in the UK?', a: 'It is sold by Brompton in the UK as an e-bike with pedal assistance and no throttle is mentioned. The page we read does not print the motor\'s rated power or cut-off speed; check the plate on the frame, which by law should give the rated output.' },
      { q: 'How much does it cost to charge?', a: `About ${h.num(h.M.coutCharge(V.batteryWh!), 1)}p for a full charge at the Ofgem cap for ${h.P.energie.periode}. Brompton gives a charging time of ${V.chargeHours}. Charged twice a week all year, that comes to a few pounds. A time-of-use tariff with a cheap night rate lowers it further; type your own rate in the charging calculator.` },
    ],
    body: (h) => `<h2>What the G Line costs you, by salary</h2>
${tableSalaires(h, V.priceGBP!, `Brompton Electric G Line at ${h.gbp(V.priceGBP!)}, 12-month hire, England, Wales or Northern Ireland, ${h.P.taxYear}, before any end-of-hire fee.`, 'ruk', 'aucun', [25000, 32000, 45000, 60000, 110000])}
<h2>Who it suits</h2>
<p>The G Line answers a mixed commute: a ride to the station, a train, a ride at the other end, or a flat with no room for a full-size bike. Its bigger wheels make it calmer on rough roads and towpaths than the smaller-wheeled Bromptons, at the price of a larger fold and more weight. At nearly 20 kg it is a bike you roll more than you carry.</p>
<h2>Keeping it at the end of the hire</h2>
<p>At ${h.gbp(V.priceGBP!)}, HMRC's accepted value is ${h.gbp(V.priceGBP! * h.P.c2w.rachat.plus500[0])} after twelve months and ${h.gbp(V.priceGBP! * h.P.c2w.rachat.plus500[4])} after four years, so an extended hire is worth asking for. Folding bikes hold their value well on the used market, which is why HMRC lets a lower value be challenged with evidence of real prices. See the ${h.a('cycle-to-work-ownership-fee', 'ownership fee')} page.</p>
<h2>Compared with other folders</h2>
<p>The ${h.a('folding-electric-bike', 'folding e-bike page')} explains what to weigh: weight with battery, folded size, wheel size and where the motor sits. For a shorter fold on a train, smaller-wheeled folders exist; for luggage and children, a ${h.a('tern-gsd-s10', 'compact cargo bike')} does what no folder can.</p>`,
  },
});

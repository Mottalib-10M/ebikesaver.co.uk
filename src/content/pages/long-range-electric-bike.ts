import { defineGuide } from '../../lib/guide-types';
import { tableModeles, EX } from '../../lib/blocs';

const MIN = 700;
export default defineGuide({
  id: 'long-range-electric-bike', group: 'types', order: 46,
  grille: { minWh: MIN, sort: 'battery' },
  related: ['electric-bike-battery', 'electric-hybrid-bike', 'e-bike-charging-cost', 'cycle-to-work-calculator'],
  sources: ['taux', 'ofgem'],
  en: {
    slug: 'long-range-electric-bike', nav: 'Long range', card: 'E-bikes with 700 Wh or more, and the miles to expect from them.',
    title: 'Long Range Electric Bike UK 2026: 700 Wh and Over, Priced',
    description: 'Long range electric bikes in the UK: models with a battery of 700 Wh or more, honest miles at ordinary and heavy use, weight, price and the cost after tax.',
    h1: 'Long range electric bikes: the biggest batteries',
    intro: () => `A long range electric bike is first of all a big battery. These have ${MIN} Wh or more, largest first. Range claims are printed under different conditions, so we compare watt-hours.`,
    resume: (h) => `Makers announce 80, 100, even 130 miles, and almost none of these figures can be compared, because each chooses its own rider, speed and level of help. The battery, in watt-hours, cannot cheat. Divide it by what you use: about 10 Wh a mile for a light rider on gentle help, 15 for an ordinary commute, 20 to 25 with hills, full help, winter or a loaded cargo bike. With ${MIN} Wh, that makes ${h.num(MIN / 10)} miles at best, ${h.num(MIN / 15)} on a normal day and around ${h.num(MIN / 22)} on a hard one. The largest batteries here hold 840 Wh, on the Specialized Vado 3 and the Levo 4. They are not free: a big battery adds two kilos over a 400 Wh one, takes longer to charge, and costs more to replace. So count your real day before you pay for it. Ten miles each way is 300 Wh on an ordinary route, and a 500 Wh battery does that with a margin. The big battery is for hills, for cargo, for touring, and for people who would like to charge on Sunday and forget about it.`,
    faqs: () => [
      { q: 'How far does a 700 Wh e-bike really go?', a: 'Count 45 miles or so for an ordinary rider on mixed roads, 70 in the gentlest mode on the flat, and 30 with full help on hills. Cold takes some of that away, as do soft tyres and a strong headwind. Plan your route on the low figure, and you will not push the bike home.' },
      { q: 'Is a second battery better than one big one?', a: 'For touring, perhaps: you charge one while using the other, and leave the second at home on short days. It costs several hundred pounds, weighs three to four kilos, and the bike must be built for it, as the Tern GSD is. For commuting, a charger at work is cheaper than either.' },
      { q: 'Does a big battery wear out sooner?', a: 'Rather the opposite. A battery ages with full charge cycles and with time. With the same miles, a big one is cycled less often, and a loss of a fifth after some years still leaves enough. Keep it between about 20 and 80% when you can, and out of the frost.' },
    ],
    body: (h) => `<h2>Long range electric bikes, after tax</h2>
${tableModeles(h, `Bikes with ${MIN} Wh or more on this site; last column through Cycle to Work on ${h.gbp(EX(h).salaire)} in England.`, (v) => (v.batteryWh ?? 0) >= MIN)}
<h2>From your route to the watt-hours</h2>
${h.table(['Miles between two charges', 'Gentle', 'Ordinary', 'Hills or load'], [15, 25, 40, 60].map((m) => [`${m} miles`, `${h.num(m * 10)} Wh`, `${h.num(m * 15)} Wh`, `${h.num(m * 22)} Wh`]), 'Battery needed at 10, 15 and 22 Wh a mile. Add a fifth for winter and for an ageing battery.', ['l', 'r', 'r', 'r'])}
<p>Read the line of your longest ordinary day, not of the longest ride you might do once. For that one, you can lower the help on the flat and keep it for the climbs.</p>
<h2>Cheaper ways to go further</h2>
<ul><li>Ask to charge at work: a second charger costs far less than 300 Wh of battery.</li><li>Pump the tyres every fortnight.</li><li>Use the second level of help instead of the last one. You arrive two minutes later.</li><li>Choose a motor at the pedals if you have hills: it uses the gears and wastes less.</li></ul>
<p>The sums behind the miles are on the ${h.a('electric-bike-battery', 'battery page')}, with a tool for your own bike. A full charge of ${MIN} Wh costs ${h.num(h.M.coutCharge(MIN), 1)}p at the price cap. For two big-battery commuters side by side, see ${h.a('specialized-vado-3-vs-turbo-tero-4', 'Vado 3 or Tero 4.0')}; for the opposite idea, the ${h.a('lightweight-electric-bike', 'lightweight bikes')}.</p>`,
  },
});

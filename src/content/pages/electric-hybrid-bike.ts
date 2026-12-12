import { defineGuide } from '../../lib/guide-types';
import { tableModeles, EX } from '../../lib/blocs';

export default defineGuide({
  id: 'electric-hybrid-bike',
  group: 'types',
  order: 40,
  outil: { mode: 'budget', categorie: 'commuter' },
  related: ['specialized-turbo-tero-4-eq', 'e-bike-vs-car', 'home', 'electric-bike-battery'],
  sources: ['taux', 'eapcFiche', 'carburant'],
  en: {
    slug: 'electric-hybrid-bike',
    nav: 'Hybrid and commuter',
    card: 'The everyday e-bike: rack, mudguards, upright position. What to look for and what it costs after tax.',
    title: 'Electric Hybrid Bike UK 2026: Commuter E-Bikes, Real Cost',
    description: 'Electric hybrid and commuter bikes in the UK: rack, mudguards, battery and weight to look for, the models we read, and your own budget on Cycle to Work.',
    h1: 'Electric hybrid bikes: the everyday commuter, after tax',
    intro: () => `Most Cycle to Work e-bikes are hybrids. Say what you can pay after the saving; the calculator gives the shop price it buys and the commuter models we have read within it.`,
    resume: (h) => {
      const m = h.M.prixMax(2000, { salaire: EX(h).salaire });
      return `A hybrid e-bike sits between a road bike and a mountain bike: an upright position, tyres wide enough for broken tarmac and gravel paths, and usually mounts for a rack and mudguards. Equipped versions come with those already fitted, which saves buying them separately and means they can be included in the Cycle to Work hire. For a daily commute three things matter more than the motor's brand: a battery that covers a week of trips without worrying (the table below sizes it); a weight you can lift onto a step or into a lift; and a frame shape you can get on easily with a bag, which is why many come in a step-through version. Every e-bike sold for the road in the UK must keep to ${h.P.eapc.watts} W and ${h.P.eapc.mph} mph. With the scheme, an employee on ${h.gbp(EX(h).salaire)} ready to pay ${h.gbp(2000)} after tax can choose a bike priced up to about ${h.gbp(m)}.`;
    },
    faqs: (h) => [
      { q: 'Hub motor or mid motor for commuting?', a: 'A hub motor in a wheel is simple and quiet; a mid motor at the pedals uses the gears and climbs better. On flat commutes both work; on hills a mid motor helps more. Both kinds are legal within the same limits.' },
      { q: 'Do I need mudguards and a rack?', a: 'For a daily commute in British weather, almost certainly. If the bike does not come with them, add them to the Cycle to Work package: they count as equipment that can be hired with the bike. Equipped versions come with them already fitted.' },
      { q: 'Step-through or crossbar?', a: 'A step-through frame is easier to mount with a bag or in work clothes. Some models, such as the Turbo Tero 4.0 EQ, are sold in both shapes at the same price. The frame shape does not change the price on Cycle to Work or the legal limits; try both before choosing, since the riding position also differs.' },
    ],
    body: (h) => `<h2>Electric hybrid bike models we have read</h2>
${tableModeles(h, `Hybrid and commuter e-bikes with a sheet on this site; makers' UK prices; last column through Cycle to Work on ${h.gbp(EX(h).salaire)}.`, 'commuter')}
<h2>A week of riding on one charge</h2>
${h.table(['Commute each way', 'Miles a week (5 days)', 'Battery needed at 15 Wh a mile'], [3, 5, 8, 12].map((d) => [`${d} miles`, h.num(d * 10), `${h.num(d * 10 * 15)} Wh`]), 'Rough sizing at a moderate 15 Wh a mile; charge more often with a smaller battery.', ['l', 'r', 'r'])}
<h2>The rest of the package</h2>
<p>Lights, a lock, mudguards, a rack, panniers and a helmet can all go into the hire, so they cost you the same percentage less as the bike. Keep the total within what your employer allows. Then compare your commute with the car: ${h.a('e-bike-vs-car', 'e-bike against the car')}.</p>`,
  },
});

import { defineGuide } from '../../lib/guide-types';
import { tableModeles, lienVelo, EX } from '../../lib/blocs';
import { VELOS_BRUTS } from '../../lib/velos';

export default defineGuide({
  id: 'best-electric-bike',
  group: 'types',
  order: 5,
  outil: { mode: 'budget' },
  related: ['electric-bikes', 'compare-electric-bikes', 'electric-hybrid-bike', 'folding-electric-bike', 'cargo-bike', 'electric-mountain-bike'],
  sources: ['taux', 'eapcFiche', 'ofgem'],
  en: {
    slug: 'best-electric-bike',
    nav: 'Best e-bike for a budget',
    card: 'Every model we have read side by side: price, battery, weight and the cost through Cycle to Work.',
    title: 'Best Electric Bike UK 2026: Models Compared After Tax',
    description: 'Electric bikes compared for the UK: makers\' prices, battery, weight and range claims side by side, with the real cost through Cycle to Work and how to choose.',
    h1: 'Electric bikes compared: price, battery, weight, real cost',
    intro: () => `Which is the best electric bike for you in the UK? "Best" depends on the ride. Start from your budget after tax: the calculator gives the shop price it buys and the models within it.`,
    resume: (h) => {
      const n = VELOS_BRUTS.length;
      return `There is no single best electric bike, only the best one for a ride: a train-and-bike commute calls for a folder, school runs for a cargo bike, country lanes and towpaths for a hybrid, trails for a mountain bike. This page puts side by side the ${n} models for which we found a UK price with its source and a photo under a free licence: price, battery in watt-hours, weight and range claim, then what each costs through the Cycle to Work scheme for an employee in England on ${h.gbp(EX(h).salaire)}. We do not test bikes and do not rank them by feel; we compare what can be checked. Two numbers tell you more than any review score. The battery's Wh divided by 10 to 20 gives a realistic range in miles. The weight with battery tells you whether you can lift it. Then the law: every model sold for the road must keep to ${h.P.eapc.watts} W of rated power and ${h.P.eapc.mph} mph of assistance.`;
    },
    faqs: (h) => [
      { q: 'Why is my bike not listed?', a: 'We add a model only when we have a UK price from the maker, a UK dealer or the cycling press, and a photo of that exact model under a free licence. That rules out press photos and shop pictures, so popular brands such as Giant, Raleigh, Halfords Carrera or Haibike are missing. This is not the whole market.' },
      { q: 'Do you take commission from brands?', a: 'No. We sell nothing, use no affiliate links and no brand has paid to appear. A model appears because people search for it and we could check its figures and show a free photo. Prices are list prices; shops may charge less, and we do not track discounts.' },
      { q: 'Which e-bike is best for Cycle to Work?', a: 'One you will ride to work: the scheme asks that at least half the use be commuting. For most people that is a hybrid with a rack and mudguards, or a folder if the commute includes a train. Check the plate first, since only a legal EAPC can be hired, then run the price through the calculator with your own salary.' },
    ],
    body: (h) => {
      const rows = VELOS_BRUTS.filter((v) => v.batteryWh && v.rangeMiles).map((v) => [lienVelo(h, v), `${h.num(v.batteryWh!)} Wh`, `${h.num(h.M.coutCharge(v.batteryWh!), 1)}p`, `${v.rangeMiles} miles`]);
      return `<h2>The best electric bike for your ride: models side by side</h2>
${tableModeles(h, `UK prices read on 12 and 13 December 2026; last column: through Cycle to Work on ${h.gbp(EX(h).salaire)} in England, 12 months, before any fee.`)}
<h2>Battery, charge and range claims</h2>
${h.table(['Model', 'Battery', 'One full charge', 'Range claimed, best case'], rows, `Charge at the Ofgem cap of ${h.p(h.P.energie.elec)}/kWh, ${h.P.energie.periode}.`, ['l', 'r', 'r', 'r'])}
<h2>Choosing by need</h2>
<p>Train and bike: a ${h.a('folding-electric-bike', 'folding e-bike')}. Children or shopping: a ${h.a('cargo-bike', 'cargo bike')}. Daily commute on roads and paths: a ${h.a('electric-hybrid-bike', 'hybrid')}. Trails: an ${h.a('electric-mountain-bike', 'electric mountain bike')}. Whatever the type, check the plate with the ${h.a('electric-bike-laws-uk', 'EAPC checker')} and run your own figures through the ${h.a('cycle-to-work-calculator', 'Cycle to Work calculator')}.</p>`;
    },
  },
});

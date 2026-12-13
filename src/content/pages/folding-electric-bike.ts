import { defineGuide } from '../../lib/guide-types';
import { tableModeles, EX } from '../../lib/blocs';

export default defineGuide({
  id: 'folding-electric-bike',
  group: 'types',
  order: 10,
  grille: { cat: 'folding', sort: 'weight' },
  related: ['brompton-electric-g-line', 'e-bike-charging-cost', 'cycle-to-work-calculator', 'cycle-to-work-scheme'],
  sources: ['taux', 'eapcFiche', 'dftGuide'],
  en: {
    slug: 'folding-electric-bike',
    nav: 'Folding e-bikes',
    card: 'Bike, train, bike: what to weigh in a folding e-bike, and what your budget buys through Cycle to Work.',
    title: 'Folding Electric Bike UK 2026: Weight, Fold, Price After Tax',
    description: 'Folding electric bikes in the UK: weight with battery, folded size, wheel size and range, the models we read, and what your budget buys on Cycle to Work.',
    h1: 'Folding electric bikes: what to weigh, and what you can afford',
    intro: () => `Folding electric bikes sold in the UK, lightest first, with the price, the battery and the weight you will lift. What each costs after the Cycle to Work saving is further down.`,
    resume: (h) => {
      const m = h.M.prixMax(2500, { salaire: EX(h).salaire });
      return `A folding e-bike is the answer to a commute in two parts, a ride and a train, or to a home without room for a full-size bike. What separates them is not so much the motor as three numbers: the weight with the battery, because you will lift it; the folded size, because it has to fit a luggage rack or a hallway; and the wheel size, which decides how stable it feels on potholed roads. Small wheels fold smaller; 20-inch wheels ride better and fold bigger. Batteries on folders are smaller than on commuters, often 300 to 350 Wh, so the range claims are shorter. Because folders sell at a premium, the Cycle to Work scheme makes a real difference: someone ready to pay ${h.gbp(2500)} after tax on ${h.gbp(EX(h).salaire)} can choose a bike priced up to ${h.gbp(m)} in the shop. The legal rules are the same as for any e-bike: ${h.P.eapc.watts} W and ${h.P.eapc.mph} mph.`;
    },
    faqs: (h) => [
      { q: 'Can I take a folding e-bike on any train?', a: 'Each train company sets its own conditions for bikes, folded bikes and e-bike batteries. Read your operator\'s cycle policy before you rely on it for a daily commute. Folding the bike does not change the rules on batteries, which some operators set apart.' },
      { q: 'How heavy is a folding e-bike?', a: 'Expect close to 20 kg with the battery for a 20-inch folder such as the Brompton Electric G Line, from 19.62 kg according to Brompton, 18 kg for the Heybike Helio F and 21 kg for the UTO PRO20. Removing the battery takes several kilos off for the carry. Weigh the bike yourself in the shop.' },
      { q: 'Is a folding bike allowed on Cycle to Work?', a: 'Yes, any cycle is, including a folding e-bike that meets the EAPC rules. Two bikes for both ends of a train journey are also allowed if both are used for commuting. At £3,699, the Brompton Electric G Line needs an FCA-authorised provider, being over £1,000.' },
    ],
    body: (h) => `<h2>Folding bikes by price, and after tax</h2>
${tableModeles(h, `Folding e-bikes on this site; prices from the makers' UK sites; last column through Cycle to Work on ${h.gbp(EX(h).salaire)}.`, 'folding')}
<p>Only three folders are listed, because we show a bike only with a photo under a free licence of that exact model. Gocycle, MiRider, Estarli, the smaller Bromptons and the Decathlon and Halfords folders are sold in the UK and worth a look too.</p>
<h2>What to compare</h2>
<ol><li>Weight with battery, and without if the battery comes out: the number you lift onto a train.</li><li>Folded size: height, width and depth against your train's luggage rack or your hallway.</li><li>Wheel size: 16-inch folds smallest, 20-inch rides more like a normal bike.</li><li>Battery in Wh: divide by 10 to 20 Wh a mile for a realistic range.</li><li>The plate: 250 W rated and help to 15.5 mph, or the bike is not an e-bike in law.</li></ol>
<h2>Charging a folder</h2>
<p>A 345 Wh battery costs about ${h.num(h.M.coutCharge(345), 1)}p to fill at the price cap. Folders often travel with their owners to the office, where charging at a desk is easy if the employer allows it. The ${h.a('e-bike-charging-cost', 'charging page')} has the figures, and the ${h.a('cycle-to-work-calculator', 'calculator')} the full Cycle to Work cost.</p>`,
  },
});

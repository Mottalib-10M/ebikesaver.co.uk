import { defineGuide } from '../../lib/guide-types';
import { tableModeles, EX } from '../../lib/blocs';

const TROIS = ['cube-trike-family-hybrid', 'chike-e-kids', 'chike-e-cargo'];
export default defineGuide({
  id: 'electric-tricycle', group: 'types', order: 48,
  grille: { only: TROIS },
  related: ['step-through-electric-bike', 'cargo-bike', 'e-bike-grants', 'electric-bike-laws-uk'],
  sources: ['taux', 'eapcFiche', 'dftGuide'],
  en: {
    slug: 'electric-tricycle', nav: 'Tricycles', card: 'Three wheels for children, loads or balance: the rules, the types and three models.',
    title: 'Electric Tricycle UK 2026: Law, Types and Family Trikes',
    description: 'Electric tricycles in the UK: is an adult e-trike legal without a licence, upright or leaning trikes, width, prices and weights, and the cost after tax.',
    h1: 'Electric tricycles for adults: law, types and prices',
    intro: () => 'An electric tricycle for adults keeps itself upright when you stop. Worried about balance? You want an upright one, with two wheels behind and a basket: see below. The three shown here are for children and loads.',
    resume: (h) => `People come to three wheels for two different reasons. Some carry children or goods and want a load that does not fall over at the lights. Others have lost confidence in their balance, after an illness, a fall or simply with the years, and want to go on riding. The first group is well served by the leaning trikes shown here: two wheels in front or behind, a box or a cabin, and a frame that tilts in corners like a bike. The second group often does better on an upright trike, with two wheels at the back and a basket between them, which stands by itself but must be ridden slowly round corners because it does not lean. In law, an electric trike is an e-bike if it has pedals, a motor rated at ${h.P.eapc.watts} W at most and help that stops at ${h.P.eapc.mph} mph: no licence, no tax, no insurance required, from the age of ${h.P.eapc.age}. Prices are high, from £5,698 for the three shown, because they are small-series machines. Simpler upright trikes cost less, and we have no free photo of them to show.`,
    faqs: () => [
      { q: 'Is it hard to ride a tricycle after a bicycle?', a: 'It is different, and the first minutes surprise people who cycle well. On an upright trike you steer with the handlebars and do not lean; on the road\'s slope it pulls to the side. Take a lesson or an hour in an empty car park. Most people are at ease within a day.' },
      { q: 'Can I get help to pay for an adapted trike?', a: 'Sometimes. Employees can use Cycle to Work, which covers adapted cycles. Charities and cycling centres lend or hire trikes cheaply. VAT relief applies only to goods designed solely for disabled people, and an ordinary electric trike does not meet that test. Our grants page lists the schemes we checked, open and closed.' },
      { q: 'Where do you store a tricycle?', a: 'On the ground floor, behind a door wide enough: count 75 to 90 cm for the machine. Few go through a narrow hallway, and at 38 to 75 kg nobody carries one upstairs. A locked shed or a cover with a ground anchor is the usual answer. Measure before you order, the gate included.' },
    ],
    body: (h) => `<h2>The electric tricycles on this site, after tax</h2>
${tableModeles(h, `Family and cargo tricycles; last column through Cycle to Work on ${h.gbp(EX(h).salaire)} in England.`, (v) => TROIS.includes(v.slug))}
<h2>Three kinds of trike</h2>
${h.table(['Kind', 'For', 'Watch for'], [['Upright, two wheels behind', 'balance, shopping, short flat trips', 'slow down before every corner'], ['Leaning, with box or cabin', 'children, deliveries, hills', 'price, width, weight'], ['Recumbent, low and long', 'back pain, long rides', 'being seen in traffic']], 'General differences between the types sold in Britain.', ['l', 'l', 'l'])}
<h2>Check the motor plate all the same</h2>
<p>Some trikes sold online are small mopeds with token pedals: 500 or 1,000 W, a throttle, 20 mph. Without type approval, registration and insurance they may not go on the road or on a cycle path. The ${h.a('electric-bike-laws-uk', 'legal check')} applies to three wheels exactly as to two. Ask for the rated power in writing before you pay a deposit.</p>
<h2>Family: which of the two?</h2>
<p>The Cube carries the children behind, the Chike in front, and one weighs twice as much as the other. We have set out the choice in ${h.a('cube-trike-family-vs-chike-e-kids', 'Cube Trike Family or Chike e-kids')}. If two wheels would do, a ${h.a('cargo-bike', 'cargo bike')} is lighter and often cheaper. Help for people on low incomes or with a disability is on the ${h.a('e-bike-grants', 'grants page')}.</p>`,
  },
});

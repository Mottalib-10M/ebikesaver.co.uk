import { defineGuide } from '../../lib/guide-types';
import { tableModeles, EX } from '../../lib/blocs';

export default defineGuide({
  id: 'step-through-electric-bike', group: 'types', order: 44,
  grille: { low: true },
  related: ['lightweight-electric-bike', 'electric-tricycle', 'electric-hybrid-bike', 'cycle-to-work-calculator'],
  sources: ['taux', 'eapcFiche'],
  en: {
    slug: 'step-through-electric-bike', nav: 'Step-through', card: 'Low frames, easy to get on in a skirt, with a child seat or with a stiff hip.',
    title: 'Step-Through Electric Bike UK 2026: Low Frames, Real Prices',
    description: 'Step-through electric bikes in the UK: low-frame models with photo, price, weight and motor, who they suit, what to check in the shop, and the cost after tax.',
    h1: 'Step-through electric bikes: the low frames, compared',
    intro: () => 'A step-through electric bike has a low frame, so you put your foot through instead of swinging a leg over the saddle. With a stiff knee or hip, look for a light one that lets both feet reach the ground. Cheapest first.',
    resume: () => `Shops used to call them ladies' bikes, and that was always a poor name. A low frame suits anyone who wears a skirt or a long coat, carries a child behind the saddle, stops often, or has a hip or a knee that no longer likes to be thrown over a bar. On an e-bike it makes even more sense, since a heavy bike is easier to hold when both feet reach the ground quickly. The old objection was that a low frame bends more. With a motor at the pedals and wide tubes, you would not notice it in town. What you should look at instead is the weight, because low frames are often the comfortable, fully equipped bikes of a range: most here are between 21 and 31 kg. Prices go from the Heybike EC Compact City, with small wheels, to family tricycles. Many other bikes on this site are also sold with a low frame; we mark here the ones whose photo and version show it. When you like a bike with a bar, ask the dealer for its other frame.`,
    faqs: () => [
      { q: 'Is a step-through bike only for women?', a: 'No. The shape of the frame has nothing to do with who rides it. In the Netherlands and Germany, makers sell the same low frame to everyone. What matters is the size: choose by the length of your legs and arms, then set the saddle and the handlebars. A good shop does this with you.' },
      { q: 'Which one is easiest with stiff knees or hips?', a: 'The lowest passage and a saddle you can set so that a foot rests flat on the ground. No maker here prints the height of that passage, so take a tape measure. Try getting on and off ten times in the shop, with a bag on the rack, before you ride at all.' },
      { q: 'Does a low frame cost more?', a: 'Usually the same price as the high one in the same range. Specialized and Canyon, for example, list both frames together. The low one sometimes sells out first in the small sizes, so order in good time if the hire has to start on a fixed date.' },
    ],
    body: (h) => `<h2>Step-through electric bikes, after tax</h2>
${tableModeles(h, `Bikes with a low frame on this site; last column through Cycle to Work on ${h.gbp(EX(h).salaire)} in England.`, (v) => v.lowStep)}
<h2>What to try in the shop</h2>
<ol><li>Get on and off ten times, on the side you always use, then on the other.</li><li>Stop with one foot down while the bike is loaded: it should not lean away from you.</li><li>Push the bike backwards and turn it round in a narrow space. This is where 28 kg show.</li><li>Find the walk assist button, which pushes the bike at up to 3.7 mph, and use it on a ramp.</li></ol>
<h2>With a child seat or a full rack</h2>
<p>A child behind the saddle makes it impossible to swing a leg over, so a low frame becomes a need and not a comfort. Check the limit of the rack: many town bikes stop at 25 or 27 kg, seat included, which a child reaches at about four. Beyond that, the ${h.a('cargo-bike', 'cargo bikes')} take over.</p>
<h2>If balance is the worry</h2>
<p>A low frame helps you to stop, not to stay upright. People who fear falling at low speed often do better with three wheels: see the ${h.a('electric-tricycle', 'electric tricycles')}. Between two comfortable town bikes, we have compared ${h.a('tenways-ago-t-vs-ago-air', 'the two Tenways AGO')}, the ${h.a('trek-verve-plus-3-vs-kalkhoff-image-3', 'Trek Verve+ and the Kalkhoff Image')}, and ${h.a('kalkhoff-image-3-vs-tenways-ago-t', 'the Kalkhoff and the AGO T')}.</p>`,
  },
});

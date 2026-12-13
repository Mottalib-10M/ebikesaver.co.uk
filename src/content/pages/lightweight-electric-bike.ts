import { defineGuide } from '../../lib/guide-types';
import { tableModeles, EX } from '../../lib/blocs';
import { VELOS_BRUTS } from '../../lib/velos';

const MAX = 22;
export default defineGuide({
  id: 'lightweight-electric-bike', group: 'types', order: 42,
  grille: { maxKg: MAX, sort: 'weight' },
  related: ['folding-electric-bike', 'step-through-electric-bike', 'electric-hybrid-bike', 'cycle-to-work-calculator'],
  sources: ['taux', 'eapcFiche'],
  en: {
    slug: 'lightweight-electric-bike', nav: 'Lightweight', card: 'E-bikes of 22 kg or less, battery included, for stairs, trains and car racks.',
    title: 'Lightweight Electric Bike UK 2026: 14.5 to 22 kg, Compared',
    description: 'Lightweight electric bikes in the UK: the models of 22 kg or less with battery, their price, what you give up for each kilo saved, and the cost after tax.',
    h1: 'Lightweight electric bikes: 22 kg or less, battery included',
    intro: () => `A lightweight electric bike is one you can carry up a flight of stairs. These weigh ${MAX} kg or less with the battery, lightest first, on figures printed by the makers or their dealers.`,
    resume: (h) => {
      const l = VELOS_BRUTS.filter((v) => v.weightKg && v.weightKg <= MAX);
      return `Most e-bikes sold in Britain weigh between 24 and 30 kg, and that is fine as long as they stay on the ground. The trouble starts with a step, a footbridge or a third floor. Of the ${VELOS_BRUTS.length} bikes on this site, ${l.length} weigh ${MAX} kg or less, and they fall into three families. The first is the city bike with one gear and a small motor in the wheel, such as the Tenways CGO600 Pro, about 18 kg and the cheapest way to a light bike. The second is the folding bike, 18 to 21 kg, which you carry folded. The third is the sporty bike with a discreet motor, the Scott Silence or the Cube AMS, between 14 and 18 kg and several thousand pounds. What they share is a smaller battery, around 350 to 400 Wh, because the battery is the heaviest part. So the trade is simple: you give up range, and often torque on hills, for a bike you can lift. If you never lift yours, take the heavier one.`;
    },
    faqs: () => [
      { q: 'What is a light weight for an e-bike?', a: 'Under 20 kg is light, under 16 kg is rare and dear. An ordinary bike without a motor weighs 11 to 15 kg, so even a light e-bike is heavier than what you may remember. Compare weights with the battery on, and ask whether mudguards, lights and rack are included, because they add two kilos.' },
      { q: 'Can I take the battery off to carry the bike?', a: 'On many bikes, yes, and it saves two to four kilos on the stairs. On others, such as the VanMoof, the battery stays inside the frame. Some of the lightest bikes hide it too. If you plan to carry the bike every day, check this before the price.' },
      { q: 'Are light e-bikes weaker on hills?', a: 'Often. Many have a hub motor of 40 to 45 Nm and one gear, made for flat towns. The mountain bikes in this list are the exception, with 50 to 60 Nm at the pedals. If your road climbs for more than a few minutes, try it there before you pay for lightness.' },
    ],
    body: (h) => `<h2>Lightweight electric bikes by price</h2>
${tableModeles(h, `E-bikes of ${MAX} kg or less on this site; last column through Cycle to Work on ${h.gbp(EX(h).salaire)} in England.`, (v) => !!v.weightKg && v.weightKg <= MAX)}
<h2>Do the suitcase test</h2>
<p>Fill a suitcase until the bathroom scales show 18 kg and carry it up your stairs. Then make it 22. A bike is harder to hold than a suitcase, since it swings and the pedals catch your shins, so add a margin. This costs nothing and tells you more than any table about which kilo matters to you.</p>
<h2>Where the missing kilos come from</h2>
<ul><li>A smaller battery: 360 Wh instead of 600 saves more than a kilo, and over ten miles of range.</li><li>One gear and a belt, instead of a cassette and a derailleur: light, silent, poor on hills.</li><li>No suspension fork: wider tyres do part of the work.</li><li>No rack or mudguards: look at the photo, because you may have to add them.</li><li>A lighter frame, carbon for instance: real kilos, at a much higher price.</li></ul>
<h2>When lightness is the wrong question</h2>
<p>If the bike sleeps in a garage and you never take the train, a 27 kg bike with a big battery is easier to live with than an 18 kg one you charge every other day. See the ${h.a('long-range-electric-bike', 'long-range bikes')}. If the difficulty is getting on the bike rather than lifting it, look at the ${h.a('step-through-electric-bike', 'low frames')}. And if it has to disappear under a desk, the ${h.a('folding-electric-bike', 'folding bikes')} are made for that.</p>`,
  },
});

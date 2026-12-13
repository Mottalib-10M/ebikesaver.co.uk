import { defineGuide } from '../../lib/guide-types';
import { tableModeles, EX } from '../../lib/blocs';

export default defineGuide({
  id: 'electric-mountain-bike',
  group: 'types',
  order: 30,
  grille: { cat: 'emtb' },
  related: ['specialized-turbo-levo-4', 'electric-bike-laws-uk', 'electric-bike-battery', 'cycle-to-work-scheme'],
  sources: ['eapcFiche', 'dftGuide', 'taux'],
  en: {
    slug: 'electric-mountain-bike',
    nav: 'Electric mountain bikes',
    card: 'Hardtail or full suspension, the trail rules, the off-road mode trap, and the commuting rule on Cycle to Work.',
    title: 'Electric Mountain Bike UK 2026: Rules, Price, Cycle to Work',
    description: 'Electric mountain bikes in the UK: the 250 W and 15.5 mph rules off road, why an off-road mode makes a motor vehicle, models, and Cycle to Work limits.',
    h1: 'Electric mountain bikes: rules, prices and the scheme',
    intro: () => `Electric mountain bikes sold in the UK with their price, battery and weight, then the two questions that matter here: is it legal on the road, and does it fit the Cycle to Work commuting rule?`,
    resume: (h) => `An electric mountain bike, or eMTB, is built for trails: wide tyres, suspension at the front or at both ends, a motor in the bottom bracket with high torque for climbing, and a large battery. In the UK it is subject to the same rules as any e-bike: ${h.P.eapc.watts} W of continuous rated power, help that cuts out at ${h.P.eapc.mph} mph, pedals that drive it, a rider of ${h.P.eapc.age} or over. Makers often quote peak power and torque, which is not the legal figure. One trap is specific to mountain bikes: some motors can be switched into an "off-road" or unrestricted mode. The Department for Transport says a bike that can do that does not comply with the EAPC regulations and is treated as a motor vehicle, wherever you ride it on a road. Through the Cycle to Work scheme an eMTB is a cycle like another, but the condition that at least half its use be for commuting makes it a harder case than a commuter: ask your employer before choosing one.`,
    faqs: (h) => [
      { q: 'Where can I ride an eMTB?', a: 'GOV.UK says a legal e-bike can be ridden on cycle paths and anywhere else pedal bikes are allowed. Trail centres and landowners set their own rules on top. A non-compliant bike is a motor vehicle and follows motor vehicle rules.' },
      { q: 'What is a hardtail eMTB?', a: 'A mountain e-bike with a suspension fork at the front and a rigid rear. It is lighter, cheaper and easier to maintain than a full-suspension bike, and can double as a rough-road commuter. The same 250 W and 15.5 mph rules apply as for any e-bike.' },
      { q: 'Does an eMTB need a bigger battery?', a: 'Climbing uses far more energy than riding on the flat, so mountain e-bikes tend to carry larger batteries than commuters: the Turbo Levo 4 Alloy has 840 Wh, according to Specialized, against 345 Wh for the Brompton Electric G Line.' },
    ],
    body: (h) => `<h2>Electric mountain bikes by price, and after tax</h2>
${tableModeles(h, `Electric mountain bikes on this site; makers' UK prices; last column through Cycle to Work on ${h.gbp(EX(h).salaire)}.`, 'emtb')}
<p>Three bikes are a short list: Trek, Giant, Whyte, Haibike, Orbea and Canyon sell others in the UK, for which we have no photo under a free licence yet.</p>
<h2>Peak power, rated power</h2>
<p>A mountain e-bike page may quote 85 Nm, 105 Nm, 600 W or 800 W. Torque is not regulated. Peak power is not what the law measures. What matters is the continuous rated power on the plate, ${h.P.eapc.watts} W at most, and the assisted speed, ${h.P.eapc.mph} mph at most. A bike that meets both can climb a steep trail with a strong motor and still be a bicycle in law.</p>
<h2>Commuting on a mountain bike</h2>
<p>A hardtail with a rack mount can be a credible commuter on country lanes and towpaths. A full-suspension bike can be ridden to work too, but its weight and its tyres make it slow on tarmac. For Cycle to Work, the test is the use: ${h.pc(h.P.c2w.trajetsQualifiants)} or more for journeys to work. Check the bike with the ${h.a('electric-bike-laws-uk', 'EAPC checker')}, and the scheme with the ${h.a('cycle-to-work-scheme', 'rules page')}.</p>`,
  },
});

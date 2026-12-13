import { defineGuide } from '../../lib/guide-types';
import { tableModeles, EX } from '../../lib/blocs';

export default defineGuide({
  id: 'cargo-bike',
  group: 'types',
  order: 20,
  grille: { cat: 'cargo' },
  related: ['compare-electric-bikes', 'e-bike-vs-car', 'cycle-to-work-higher-rate', 'electric-bike-insurance'],
  sources: ['taux', 'dftGuide', 'eapcFiche'],
  en: {
    slug: 'cargo-bike',
    nav: 'Cargo bikes',
    card: 'Longtail or front box, children or shopping: electric cargo bikes and what they cost after tax.',
    title: 'Cargo Bike UK 2026: Electric Longtails, Price After Tax',
    description: 'Electric cargo bikes in the UK: longtail or front-loader, load limits, models with their prices, and how Cycle to Work brings a £5,000 bike within reach.',
    h1: 'Electric cargo bikes: the car-replacing bike, after tax',
    intro: () => `Electric cargo bikes sold in the UK, longtails, front boxes and three-wheelers, with their price, battery and weight. They are dear, which is where the Cycle to Work saving counts most in pounds.`,
    resume: (h) => {
      const r = h.M.c2w({ prix: 5900, salaire: 45000 });
      return `A cargo bike carries what an ordinary bike cannot: one or two children, a week's shopping, tools for work. There are two main shapes. A longtail extends the back of the bike into a long rack with footrests and seats; it rides much like a normal bike and fits more easily through doors. A front-loader, or box bike, puts a box between the rider and the front wheel; it holds more and lets you see the children, but it is longer and heavier to steer. Almost all are sold with a motor now, because forty kilos of bike plus a load is hard work uphill. The Department for Transport guidance names cargo cycles, with or without electric assistance, among the bikes the Cycle to Work scheme can include. At ${h.gbp(5900)}, a cargo bike costs an employee on ${h.gbp(45000)} about ${h.gbp(r.net)} through the scheme, a saving of ${h.gbp(r.economie)}, as long as the employer uses an FCA-authorised provider for a hire above ${h.gbp(h.P.c2w.limiteFsma)}.`;
    },
    faqs: (h) => [
      { q: 'Is an electric cargo bike legal on UK roads?', a: `Yes if it meets the EAPC rules like any e-bike: ${h.P.eapc.watts} W continuous, help stopping at ${h.P.eapc.mph} mph, pedals that can move it. Cargo bikes with stronger motors are motor vehicles in law. A strong motor is not needed for the law: torque is not limited, only the continuous rated power and the assisted speed.` },
      { q: 'Can I carry children on a cargo bike?', a: 'Makers sell seats, rails and covers for children on their cargo bikes and state a maximum load. Stay within the maker\'s gross weight and use the fittings designed for the bike. Fit only the seats and rails sold for that frame, check the weight of the children and the bike together against the limit, and practise braking with a load before the first school run.' },
      { q: 'Where do I park a cargo bike?', a: 'That is often the real constraint: a longtail can stand upright on some models, a front-loader needs a ground-floor space. Measure the door and the corridor before you buy. Ask your employer about space at work as well: a cargo bike on Cycle to Work still has to be locked somewhere safe every day.' },
    ],
    body: (h) => `<h2>Cargo bikes by price, and after tax</h2>
${tableModeles(h, `Cargo e-bikes on this site; UK prices read on 12 and 13 December 2026; last column through Cycle to Work on ${h.gbp(EX(h).salaire)}.`, 'cargo')}
<h2>Longtail or front box</h2>
${h.table(['', 'Longtail', 'Front-loader'], [['Feels like', 'a long ordinary bike', 'a bike with a wheelbarrow in front'], ['Children', 'behind you, on seats or a bench', 'in front of you, in the box'], ['Storage', 'easier through doors', 'needs a large ground-floor space'], ['Load', 'rear rack and side bags', 'a large open or covered box']], 'General differences; each maker states the load limits of its own bike.', ['l', 'l', 'l'])}
<h2>A big sacrifice needs room</h2>
<p>A ${h.gbp(5900)} bike over twelve months is a sacrifice of ${h.gbp(5900 / 12)} a month. On a modest salary that can bump into the minimum wage floor; an eighteen-month hire brings it to ${h.gbp(5900 / 18)}. The ${h.a('cycle-to-work-scheme', 'rules checker')} tests your case, the ${h.a('e-bike-vs-car', 'car comparison')} shows what replacing a second car saves.</p>`,
  },
});

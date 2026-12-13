import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'electric-bike-laws-uk',
  group: 'rules',
  order: 10,
  outil: { mode: 'eapc' },
  related: ['e-bike-throttle-uk', 'electric-bike-conversion-kit', 'electric-bike-insurance', 'cycle-to-work-calculator'],
  sources: ['eapcFiche', 'eapcRegles', 'nidirect', 'dftGuide'],
  en: {
    slug: 'electric-bike-laws-uk',
    nav: 'E-bike laws',
    card: '250 W, 15.5 mph, pedals, age 14: check your bike against the EAPC rules, Northern Ireland included.',
    title: 'Electric Bike Laws UK 2026: 250 W, 15.5 mph, Age 14 Checker',
    description: 'Electric bike laws in the UK: the EAPC limits of 250 W and 15.5 mph, age 14, throttles, Northern Ireland, and what a bike over the limits counts as in law.',
    h1: 'Electric bike laws in the UK: is your e-bike legal?',
    intro: () => `Read the plate on the frame and type what it says. The checker applies the electrically assisted pedal cycle rules and tells you whether the bike counts as a bicycle, needs approval, or is a moped in law.`,
    resume: (h) => `In Great Britain an e-bike is legally a bicycle only if it is an electrically assisted pedal cycle, or EAPC. Three conditions make one: pedals that can propel it, a motor with a maximum continuous rated power of ${h.P.eapc.watts} W, and assistance that cuts out when the bike reaches ${h.P.eapc.mph} mph, which is ${h.P.eapc.kmh} km/h. The rider must be ${h.P.eapc.age} or over. Such a bike needs no licence, no registration, no vehicle tax and no insurance, and it may go on roads, cycle lanes and cycle tracks, but not on the pavement. The bike should carry a plate or marking with the maker's name, the motor's rated output and the battery voltage or the top assisted speed. Anything outside those limits, such as a 750 W motor, help up to 20 mph or an "off-road" mode, is a motor vehicle: it needs type approval, registration, tax, insurance, a driving licence and a motorcycle helmet. Northern Ireland, through nidirect, applies the same 250 W and 15.5 mph limits.`,
    faqs: (h) => [
      { q: 'Is 250 W the peak or the continuous power?', a: 'The continuous rated power. Motors can deliver more for short bursts; the law looks at the rating on the plate. A seller who quotes only a peak figure of 500 W or more is not telling you the rated power.' },
      { q: 'Can I ride an e-bike on the pavement?', a: 'No, no more than an ordinary bicycle. Roads, cycle lanes, cycle tracks and shared paths signed for cycles are fine. An EAPC is treated as a bicycle, so the same rules apply: GOV.UK lists cycle paths and anywhere else pedal bikes are allowed, and says it cannot be ridden on pavements.' },
      { q: 'Do I need a helmet on an e-bike?', a: 'Not by law for an EAPC; it is recommended. A non-compliant bike is a motor vehicle, and its rider must wear an approved motorcycle helmet. For a legal e-bike, wearing one is your choice; nidirect calls an appropriate helmet highly recommended, and some cycle policies ask about it.' },
      { q: 'What about speed pedelecs?', a: `A speed pedelec that helps beyond ${h.P.eapc.mph} mph is not an EAPC. It is treated as a moped and needs type approval, registration, insurance, a licence and a motorcycle helmet. They cannot go through Cycle to Work, which only hires cycles.` },
      { q: 'Is the age limit 14 in Northern Ireland too?', a: 'Yes. nidirect gives the same minimum age of 14, the same 250 W and 15.5 mph limits, and says that an EAPC needs no licence, registration or insurance. nidirect also says a bike that can be propelled without pedalling needs type approval, and recommends a helmet.' },
    ],
    body: (h) => `<h2>Electric bike laws in one table</h2>
${h.table(['Condition', 'EAPC (a bicycle in law)', 'Otherwise'], [['Motor, continuous rated power', `${h.P.eapc.watts} W or less`, 'motor vehicle'], ['Help stops at', `${h.P.eapc.mph} mph (${h.P.eapc.kmh} km/h)`, 'moped or motorcycle'], ['Pedals', 'must be able to propel it', 'motor vehicle'], ['Throttle', `walk assist up to ${h.P.eapc.aideMarche} mph; beyond, type approval`, 'needs approval'], ['Rider age', `${h.P.eapc.age} or over`, 'licence age of the vehicle class'], ['Licence, tax, registration, insurance', 'none', 'all required'], ['Helmet', 'recommended', 'motorcycle helmet required']], 'Electrically Assisted Pedal Cycles Regulations 1983, as amended in 2015; Department for Transport information sheet.', ['l', 'l', 'l'])}
<h2>Where the law comes from</h2>
<p>The definition is in the Electrically Assisted Pedal Cycles Regulations 1983, amended in 2015 to the European limits of 250 W and 25 km/h. The Department for Transport information sheet, updated on ${h.date('2024-12-10')}, also lists the plate the bike should carry: the maker's name, the rated output of the motor and the battery's nominal voltage, or, without a plate, a durable marking with the maker, the output and the top speed. Brakes, lights and reflectors follow the Pedal Cycles (Construction and Use) Regulations and the lighting rules for ordinary bikes.</p>
<h2>Bikes that fail, and why it matters</h2>
<p>Some bikes sold online are advertised with motors above 250 W, throttles that work at any speed, or a mode that lifts the 15.5 mph cut-off. The Department for Transport treats an "off-road" mode as not complying with the regulations. Ridden on a public road, such a bike is an unregistered, untaxed and uninsured motor vehicle, and the rider can be prosecuted for driving without a licence or insurance. It also cannot be bought through the ${h.a('cycle-to-work-calculator', 'Cycle to Work scheme')}, which only covers cycles. The ${h.a('e-bike-throttle-uk', 'throttle page')} explains the approval route, and the ${h.a('electric-bike-conversion-kit', 'conversion kit page')} how the same limits apply to a kit.</p>
<h2>Northern Ireland</h2>
<p>The Department for Transport information sheet covers Great Britain only and sends Northern Ireland readers to the Department for Infrastructure. nidirect sets out the same conditions: over 14, 250 W, 15.5 mph, pedals; no licence, registration or insurance for a compliant bike; a type approval for a bike that moves without pedalling.</p>`,
  },
});

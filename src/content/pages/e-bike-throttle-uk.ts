import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'e-bike-throttle-uk',
  group: 'rules',
  order: 20,
  cas: {
    liste: (h) => [{ titre: 'No throttle, help only when you pedal', reponse: 'Legal as a bicycle', detail: `with ${h.P.eapc.watts} W rated and help to ${h.P.eapc.mph} mph` }, { titre: `Walk assist up to ${h.P.eapc.aideMarche} mph`, reponse: 'Legal as a bicycle', detail: 'a push button for walking or setting off' }, { titre: 'Throttle that drives it without pedalling', reponse: 'Needs type approval', detail: 'without the paperwork, it is a motor vehicle' }],
    outil: 'electric-bike-laws-uk', params: 'throttle=complet', texte: 'Check my bike with its throttle',
  },
  related: ['electric-bike-laws-uk', 'electric-bike-conversion-kit', 'electric-bike-insurance', 'cheap-electric-bike'],
  sources: ['eapcFiche', 'eapcRegles', 'nidirect'],
  en: {
    slug: 'e-bike-throttle-uk',
    nav: 'Throttles',
    card: 'Walk assist to 3.7 mph is fine; a throttle that drives the bike further needs type approval.',
    title: 'E-Bike Throttle UK 2026: Twist and Go, Walk Assist, Law',
    description: 'E-bike throttles in the UK: walk assist up to 3.7 mph is allowed, a twist and go throttle needs type approval since 2016, and what an unapproved bike is.',
    h1: 'E-bike throttles in the UK: what is legal',
    intro: () => `What an e-bike throttle changes in UK law depends on one thing: can it move the bike while you are not pedalling? Three cases, then the checker for yours.`,
    resume: (h) => `A throttle lets the motor move the bike without you pedalling. UK law separates two cases. A walk assist, which pushes the bike at walking pace, up to ${h.P.eapc.aideMarche} mph, is outside the scope of type approval: an otherwise legal e-bike that has one stays an EAPC. A throttle that drives the bike faster, what the government calls a "twist and go", still counts as an EAPC only if the bike has been type approved; that requirement applies to bikes placed on the market or put into service after ${h.date(h.P.eapc.throttleDepuis)}. Without approval, a twist and go bike is treated as a motor vehicle on the road, which means registration, tax, insurance, a licence and a motorcycle helmet. An importer or an individual can apply for an individual approval, the Motorcycle Single Vehicle Approval, in which the bike falls in the 250 W low powered moped category. Many cheap bikes sold online have a throttle and no approval: ask for the certificate before you pay.`,
    faqs: (h) => [
      { q: 'Is a throttle on an e-bike illegal in the UK?', a: `Not as such. A walk assist up to ${h.P.eapc.aideMarche} mph is allowed on any legal e-bike. A full throttle is allowed on a bike that is type approved; without approval it makes the bike a motor vehicle. Ask the seller which case applies before you buy.` },
      { q: 'What about bikes bought before 2016?', a: 'The type approval rule applies to twist and go bikes placed on the market or put into service from 1 January 2016. For an older unregistered bike, the Department for Transport suggests checking with the DVSA. Above all, the bike must still meet the power and speed limits.' },
      { q: 'Can I just remove the throttle?', a: 'Removing it so that the motor only helps while you pedal, within 250 W and 15.5 mph, makes the bike a standard EAPC. Disabling it with software that can be switched back is a weaker argument if you are stopped.' },
      { q: 'Can I get a throttle bike on Cycle to Work?', a: 'Only if it is a legal EAPC, so a type approved one, or one with walk assist only. A provider will refuse a bike that is a motor vehicle. Ask the provider for its list of accepted bikes, and ask the shop for the approval certificate when the bike has a full throttle.' },
    ],
    body: (h) => `<h2>Three kinds of throttle</h2>
${h.table(['Throttle', 'What it does', 'Status'], [['None', 'motor helps only while you pedal', 'EAPC if within 250 W and 15.5 mph'], ['Walk or start assist', `moves the bike up to ${h.P.eapc.aideMarche} mph without pedalling`, 'EAPC, outside type approval'], ['Twist and go', 'drives the bike without pedalling up to 15.5 mph', 'EAPC only once type approved'], ['Any throttle beyond 15.5 mph', 'motor drives the bike faster', 'moped or motorcycle']], 'Department for Transport, EAPC information sheet (updated 10 December 2024).', ['l', 'l', 'l'])}
<h2>How a twist and go bike gets approved</h2>
<p>Most approved bikes are approved at manufacture, by the maker, under the type approval rules for light vehicles. A bike without it can go through the Motorcycle Single Vehicle Approval run by the DVSA, as a 250 W low powered moped. It approves one bike at a time and is the route the information sheet names for importers and individuals. For a private buyer the practical test is simple: the seller should be able to show the approval certificate. If they talk about a "UK legal mode" that you can switch off, the bike is not an EAPC.</p>
<h2>How to tell which throttle you have</h2>
<p>Lift the rear wheel, or the wheel with the motor, with the bike switched on and nobody on it, and use the throttle without touching the pedals. If the wheel creeps at walking speed and no more, it is a walk assist. If it spins up to full speed, it is a twist and go, whatever the shop called it. A third kind only works while the pedals turn: it adds power to your effort, and the bike is then judged on its 250 W and its 15.5 mph like any other. Some bikes change from one kind to another in a menu. The law looks at what the bike can do, so a setting you can change back in ten seconds protects nobody.</p>
<h2>If you need a throttle to ride</h2>
<p>Some riders ask for a throttle because a knee, a hip or a heart will not turn the pedals from a standstill. Try first a bike with a torque sensor and a low gear, or a walk assist to set off: many find it enough. If it is not, buy a model approved as a twist and go, with its certificate, from a British dealer who will write that on the invoice. An occupational therapist or a local inclusive cycling centre can let you try several before you pay for one.</p>
<h2>Why it matters for cheap bikes</h2>
<p>Throttles appear on some of the cheapest bikes sold online, some of which also quote motors far above 250 W. Ridden on a road, such a bike is a motor vehicle without registration, licence or insurance, and the rider can be prosecuted for it. Before buying, check the plate with the ${h.a('electric-bike-laws-uk', 'EAPC checker')}; if you want to keep a throttle, look for an approved model, and compare with the ${h.a('cheap-electric-bike', 'cheaper legal e-bikes')}.</p>`,
  },
});

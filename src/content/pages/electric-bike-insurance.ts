import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'electric-bike-insurance',
  group: 'rules',
  order: 40,
  outil: { mode: 'assurance' },
  related: ['cycle-to-work-leaving-job', 'electric-bike-laws-uk', 'e-bike-throttle-uk', 'cycle-to-work-calculator'],
  sources: ['eapcRegles', 'eapcFiche', 'nidirect', 'dftGuide'],
  en: {
    slug: 'electric-bike-insurance',
    nav: 'Insurance',
    card: 'Not required by law for a legal e-bike, required for anything faster. And on Cycle to Work, the bike is not yours.',
    title: 'Electric Bike Insurance UK 2026: When the Law Requires It',
    description: 'Electric bike insurance in the UK: not required for a legal EAPC, required as motor cover above 250 W or 15.5 mph, and why a Cycle to Work bike needs it.',
    h1: 'Electric bike insurance: required, or just wise?',
    intro: () => `Three questions about the bike tell you whether insurance is a legal duty. The rest of the page covers the cases where it is your choice but matters: theft, and a bike on Cycle to Work.`,
    resume: (h) => `For a legal e-bike, an electrically assisted pedal cycle within ${h.P.eapc.watts} W and ${h.P.eapc.mph} mph, insurance is not required by law in Great Britain or in Northern Ireland: GOV.UK says it does not need to be registered, taxed or insured, and nidirect says the same while advising riders to consider cover for damage, theft, injury and liability. Once a bike is over the limits, or has an unapproved twist and go throttle, it is a motor vehicle and must carry motor insurance, like a moped, with registration, tax and a licence; specialist e-bike policies do not replace that. On the Cycle to Work scheme there is a further point: the bike belongs to your employer or its provider throughout the hire, you are responsible for its care and security, and the salary sacrifice payments continue after a theft whatever an insurer pays. The Department for Transport guidance therefore recommends separate insurance, or checking that home contents cover includes the bike, and telling the insurer who owns it.`,
    faqs: (h) => [
      { q: 'Does home insurance cover an e-bike?', a: 'Sometimes, inside the home, often with a limit per item. Cover away from home usually needs an add-on. Read the policy for a single item limit, theft away from home and whether e-bikes are named. For a Cycle to Work bike, tell the insurer it belongs to your employer or the provider.' },
      { q: 'What does third-party liability cover mean for a cyclist?', a: 'It pays if you injure someone or damage their property while riding. It is not compulsory on a bicycle or a legal e-bike, but a serious claim can be large. Some memberships of cycling organisations include it. Check whether you already have it through a home policy.' },
      { q: 'Will an insurer cover a bike with a 500 W motor?', a: 'A cycle policy is written for bicycles and legal e-bikes. A bike over the EAPC limits is a motor vehicle and needs motor insurance; many cycle insurers exclude such bikes or modified ones. Riding such a bike on a road without motor insurance is an offence in itself, whatever cycle policy you hold.' },
      { q: 'Do I have to insure a Cycle to Work bike?', a: 'The guidance recommends it rather than requiring it; your provider or employer may require it in the hire agreement. Either way, you pay for the bike until the end of the hire if it is stolen. Read the hire agreement for any condition on locks.' },
    ],
    body: (h) => `<h2>Electric bike insurance: when it is a legal duty</h2>
${h.table(['Your bike', 'Insurance by law', 'Also required'], [[`Pedal assist, ${h.P.eapc.watts} W or less, help stops at ${h.P.eapc.mph} mph`, 'no', 'nothing'], ['Walk assist up to 3.7 mph', 'no', 'nothing'], ['Twist and go throttle, type approved', 'no, it is an EAPC', 'nothing'], ['Twist and go throttle, not approved', 'yes, motor insurance', 'approval, registration, tax, licence, helmet'], [`Over ${h.P.eapc.watts} W, or help above ${h.P.eapc.mph} mph`, 'yes, motor insurance', 'registration, tax, licence, helmet']], 'From the GOV.UK rules and the Department for Transport EAPC information sheet.', ['l', 'l', 'l'])}
<h2>What a cycle policy usually covers</h2>
<p>Policies sold for bicycles and e-bikes combine some of: theft at home and away, accidental damage, third-party liability, personal accident, breakdown assistance and cover abroad. Conditions matter as much as the price: a lock of an approved standard, the bike locked to a fixed object, the battery covered as part of the bike, and exclusions for paid delivery work or for modified bikes. Compare the excess and the limit for theft away from home, which is where most bikes are taken.</p>
<h2>On Cycle to Work</h2>
<p>The hire agreement makes you responsible for the bike while it belongs to someone else. If it is stolen in month four, the payments run to the end; the ${h.a('cycle-to-work-leaving-job', 'calculator for a hire cut short')} shows the balance. A policy taken out for the hire should name the owner; if the bike goes on home contents cover, tell the insurer that it is hired. A good lock can be part of the safety equipment hired with the bike, so it costs less after tax. Bike legality first: ${h.a('electric-bike-laws-uk', 'check yours')}.</p>`,
  },
});

import { defineGuide } from '../../lib/guide-types';
import { EX } from '../../lib/blocs';

export default defineGuide({
  id: 'cycle-to-work-scheme',
  group: 'c2w',
  order: 10,
  outil: { mode: 'regles' },
  related: ['cycle-to-work-ownership-fee', 'cycle-to-work-leaving-job', 'cycle-to-work-2027', 'electric-bike-laws-uk'],
  sources: ['dftGuide', 'sacrifice', 'taux', 'indep'],
  en: {
    slug: 'cycle-to-work-scheme',
    nav: 'Scheme rules',
    card: 'Who can join, the £1,000 question, the minimum wage floor and the 50% commuting rule, checked on your pay.',
    title: 'Cycle to Work Scheme UK 2026: Rules, Limits, Who Can Join',
    description: 'Cycle to Work scheme rules in the UK: employees only, the £1,000 FCA limit, the minimum wage floor on your sacrifice and the commuting rule, on your pay.',
    h1: 'Cycle to Work scheme: can you join, and for how much?',
    intro: () => `To check the Cycle to Work scheme rules on your case, say whether you are employed, the price, your salary and hours. The checker tests the two limits that stop most requests: the minimum wage after the sacrifice, and the value an employer may hire without FCA authorisation.`,
    resume: (h) => {
      const f = h.M.plancher({ salaire: 24000, mensuel: EX(h).prix / 12, heures: 37.5 });
      return `The Cycle to Work scheme is a tax exemption, not a government grant: your employer, or a provider it uses, buys a bike and safety kit and hires it to you, and you pay the hire from your gross salary. It is open to anyone taxed as an employee, whatever the size of the employer, but the employer has to choose to run it and must offer it to its whole workforce. Two limits matter more than any other. First, the salary left after the sacrifice must not fall below the National Minimum Wage, £${h.P.smic.a21.toFixed(2)} an hour from age 21: on ${h.gbp(24000)} for 37.5 hours a week, a ${h.gbp(EX(h).prix)} bike over twelve months would leave ${h.gbp(f.horaire)} an hour, ${f.ok ? 'just enough' : 'too little'}, and the most that fits is ${h.gbp(f.maxMensuel)} a month. Second, an employer that is not authorised by the Financial Conduct Authority can only hire goods worth up to ${h.gbp(h.P.c2w.limiteFsma)}; above that, it needs authorisation or a provider that holds it.`;
    },
    faqs: (h) => [
      { q: 'Does my employer have to offer Cycle to Work?', a: 'No. Any employer may run it, in the public, private or voluntary sector, but none is obliged to. If yours does, it must make the offer of hired bikes available to all employees, even if not every group pays through salary sacrifice.' },
      { q: 'Do I have to cycle to work every day?', a: `No. The guidance asks that at least ${h.pc(h.P.c2w.trajetsQualifiants)} of the bike's use be for qualifying journeys, meaning travel to work or between workplaces. Nobody logs your rides, but a bike bought for weekend racing alone is not what the exemption is for.` },
      { q: 'Can I get two bikes on the scheme?', a: 'Yes, the guidance allows two cycles for one employee, for example one at each end of a train journey, as long as both are used for commuting. Without FCA authorisation the £1,000 limit then covers both together. Each bike must still be a legal cycle.' },
      { q: 'Can an under-18 join?', a: 'The tax rules allow it, but a hire agreement with a minor raises contract law questions, so the guidance suggests a guarantor or hiring a bike without salary sacrifice. The minimum wage floor for under-18s is lower, but the sacrifice must still leave pay at or above it.' },
      { q: 'Does salary sacrifice affect my pension or benefits?', a: 'It can. Your contractual pay is lower, so statutory payments and some earnings-related benefits are worked out on less, and your employer decides whether pension contributions use the old figure. For a bike, the amounts are usually small; HMRC\'s salary sacrifice page lists what to check.' },
    ],
    body: (h) => `<h2>Cycle to Work scheme conditions, one by one</h2>
<p>The exemption sits in section 244 of the Income Tax (Earnings and Pensions) Act 2003. The Department for Transport guidance turns it into practical conditions. The employee must never own the bike during the hire. The employer must offer the scheme across the workforce. The bike must be a cycle in the sense of the Road Traffic Act, which includes tricycles, cargo bikes and legal e-bikes, but not e-scooters. Safety equipment can be added: lights, locks, a helmet, panniers, mudguards, a child seat, a pump, reflective clothing.</p>
<h2>The minimum wage floor</h2>
<p>HMRC's salary sacrifice guidance is direct: an arrangement must not reduce cash earnings below the National Minimum Wage, and the employer has to cap the deduction. The rates since ${h.date(h.P.smic.depuis)} are £${h.P.smic.a21.toFixed(2)} from age 21, £${h.P.smic.a18.toFixed(2)} from 18 to 20, and £${h.P.smic.a16.toFixed(2)} under 18 and for apprentices in their first year. ${h.table(['Monthly sacrifice', 'Hire of 12 months buys', 'Hire of 18 months buys', 'Lowest salary at 37.5 h a week'], [50, 100, 150, 200].map((m) => [h.gbp(m), h.gbp(m * 12), h.gbp(m * 18), h.gbp(h.P.smic.a21 * 37.5 * 52 + m * 12)]), 'Salary needed so that the sacrifice leaves at least the National Living Wage, age 21 or over.', ['l', 'r', 'r', 'r'])} If the sum does not fit, the guidance suggests a cheaper package, a longer hire, or a hire without salary sacrifice.</p>
<h2>The £1,000 question</h2>
<p>For tax and National Insurance there is no limit on the value of the bike. The ${h.gbp(h.P.c2w.limiteFsma)} figure comes from the Consumer Credit Act: a hire to an individual is a regulated consumer hire, and an employer can only rely on the exemption for small agreements if the goods are worth no more than ${h.gbp(h.P.c2w.limiteFsma)}. Most e-bikes cost more, which is why employers use a provider authorised by the FCA. Your HR team knows which route it uses; some employers still cap the value for their own reasons.</p>
<h2>Self-employed, directors, part-timers</h2>
<p>The self-employed cannot join: they have no PAYE salary to sacrifice. ${h.src('indep', 'GOV.UK on expenses if you are self-employed')} covers a bike used for business. A company director on the payroll is an employee for this purpose. Part-time staff can join if the sacrifice keeps them above the minimum wage; the checker above uses your hours for exactly that test. Next step once you are in: the ${h.a('cycle-to-work-calculator', 'calculator')} for your own saving, then ${h.a('cycle-to-work-ownership-fee', 'what happens at the end')}.</p>`,
  },
});

import { defineGuide } from '../../lib/guide-types';
import { EX } from '../../lib/blocs';

export default defineGuide({
  id: 'cycle-to-work-leaving-job',
  group: 'c2w',
  order: 60,
  outil: { mode: 'reste' },
  related: ['cycle-to-work-scheme', 'electric-bike-insurance', 'cycle-to-work-ownership-fee', 'cycle-to-work-calculator'],
  sources: ['dftGuide', 'taux', 'sacrifice'],
  en: {
    slug: 'cycle-to-work-leaving-job',
    nav: 'Leaving or theft mid-hire',
    card: 'Leaving your job or losing the bike before the hire ends: what is still owed, before and after tax.',
    title: 'Cycle to Work Leaving Job 2026: What You Owe if You Go',
    description: 'Cycle to Work if you leave your job or the e-bike is stolen mid-hire: the unpaid balance, why it is often paid from net pay, and what employers can ask.',
    h1: 'Cycle to Work: leaving your job, or losing the bike, mid-hire',
    intro: () => `Cycle to Work and leaving your job: type the price, the length of the hire and the months already paid. The calculator shows what is left, and what it costs you if it is paid from gross pay or from net pay.`,
    resume: (h) => {
      const r = h.M.reste({ prix: EX(h).prix, duree: 12, mois: 4, salaire: EX(h).salaire });
      return `A Cycle to Work hire is a contract for a fixed period, usually twelve or eighteen months, and the employer has paid for the bike on day one. If you leave the job before the end, the Department for Transport guidance lets the employer ask you to pay compensation for the cost it has not recovered; the hire agreement says how. That balance is usually taken from your final pay after tax, so the saving on it is lost: four months into a twelve-month hire for a ${h.gbp(EX(h).prix)} bike, ${h.gbp(r.brut)} remains, all of it at full cost. If the bike is stolen, the rule is different: the salary sacrifice carries on, whatever the insurer pays, so the remaining payments still come from gross pay and cost you about ${h.gbp(r.siPrelevement)} after tax and National Insurance. That is why the guidance recommends insuring the bike, or telling your home insurer who owns it.`;
    },
    faqs: (h) => [
      { q: 'Can my employer take the balance from my last payslip?', a: 'If the hire agreement and your contract allow it, yes, and many do. Deductions from final pay must still respect the minimum wage rules for the pay period. Read the agreement you signed before you resign. Paid this way, the balance comes from taxed pay, so the scheme\'s saving on it is lost.' },
      { q: 'Can I keep paying the provider after I leave?', a: 'Some providers allow it, others transfer the hire to a new employer that runs the same scheme. Neither is a right; ask before your last day. Whatever is agreed, get it in writing before you leave, with the amount and the date of the last payment, and keep the bike\'s paperwork until the hire is closed.' },
      { q: 'Who owns the bike if it is stolen?', a: 'Your employer or its provider, during the whole hire. Tell your insurer who owns it: a claim paid on a bike you do not own can be refused if you did not say so. Report the theft to the police and to the provider at once.' },
      { q: 'Does maternity leave stop the payments?', a: 'Not by itself. A sacrifice continues during paid leave if your pay covers it; if statutory pay would fall below its floor, the employer must adjust. HMRC\'s salary sacrifice guidance covers statutory pay. Ask HR before the leave starts how the hire will be handled.' },
    ],
    body: (h) => {
      const p = EX(h).prix;
      return `<h2>Cycle to Work when leaving your job: what is left, month by month</h2>
${h.table(['Months paid', 'Still owed', 'Theft: cost after tax and NI', 'Leaving: cost from net pay'], [2, 4, 6, 9, 11].map((m) => { const r = h.M.reste({ prix: p, duree: 12, mois: m, salaire: EX(h).salaire }); return [String(m), h.gbp(r.brut), h.gbp(r.siPrelevement), h.gbp(r.brut)]; }), `A ${h.gbp(p)} e-bike on a 12-month hire, ${h.gbp(EX(h).salaire)} salary in England.`, ['l', 'r', 'r', 'r'])}
<h2>Leaving: the cost of a short stay</h2>
<p>The guidance says an employee whose job lasts less than twelve months can still join, as long as they stay in the scheme for the length of their employment. In practice, a new job is the moment most people end a hire early. Before you hand in your notice, look at three things in the agreement: whether the balance is due at once, whether it is taken from final pay, and whether the bike can be bought or must be returned. A balance paid from net pay loses the tax saving on that part, which makes a bike bought six months before leaving noticeably dearer than planned.</p>
<h2>Theft: the payments go on</h2>
<p>The guidance is explicit that salary sacrifice payments continue irrespective of any insurance claim. If the bike is stolen four months in, you keep paying for a bike you no longer have; the insurer, if you have one, pays out on the value of the bike, usually to its owner. A good lock is part of the safety equipment you can include in the hire, and the ${h.a('electric-bike-insurance', 'insurance page')} explains what a policy covers. Full rules: ${h.a('cycle-to-work-scheme', 'Cycle to Work scheme')}.</p>`;
    },
  },
});

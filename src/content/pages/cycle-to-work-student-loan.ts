import { defineGuide } from '../../lib/guide-types';
import { EX, tableSalaires } from '../../lib/blocs';

export default defineGuide({
  id: 'cycle-to-work-student-loan',
  group: 'c2w',
  order: 50,
  cas: {
    liste: (h) => (['aucun', 'plan2', 'plan5'] as const).map((p) => { const r = h.M.c2w({ prix: 2000, salaire: 34000, pret: p }); return { titre: `£2,000 bike on £34,000, ${h.M.PRET_NOM[p].toLowerCase()}`, reponse: `You pay ${h.gbp(r.net)}`, detail: `${h.pc(r.pct)} saved` }; }),
    outil: 'cycle-to-work-calculator', params: 'pret=plan2&salaire=34000', texte: 'Work out my own bike with my loan plan',
  },
  related: ['cycle-to-work-calculator', 'cycle-to-work-scotland', 'cycle-to-work-scheme', 'cycle-to-work-higher-rate'],
  sources: ['taux', 'sacrifice', 'dftGuide'],
  en: {
    slug: 'cycle-to-work-student-loan',
    nav: 'With a student loan',
    card: 'Plan 1, 2, 4 or 5: above the threshold the sacrifice also cuts your 9% repayment.',
    title: 'Cycle to Work and Student Loan 2026-27: the Extra 9% Saving',
    description: 'Cycle to Work with a student loan: above your plan threshold the sacrifice also cuts the 9% repayment, so a Plan 2 graduate on £32,000 saves 37% in all.',
    h1: 'Cycle to Work with a student loan: the extra 9%',
    intro: () => `With Cycle to Work and a student loan, the saving can be nine points larger. The 9% repayment is worked out on the same pay as National Insurance, so the sacrifice lowers it too.`,
    resume: (h) => {
      const a = h.M.c2w({ prix: EX(h).prix, salaire: EX(h).salaire, pret: 'plan2' });
      return `Student loan repayments are taken through payroll at 9% of the pay above your plan's threshold, on the same earnings as National Insurance. A salary sacrifice lowers those earnings, so if you earn above the threshold, each pound sacrificed also cuts the repayment by 9p. For a Plan 2 graduate on ${h.gbp(EX(h).salaire)}, a ${h.gbp(EX(h).prix)} e-bike saves 20% income tax, ${h.pc(h.P.ni.taux)} National Insurance and 9% of loan repayment: ${h.gbp(a.economie)} in all, ${h.pc(a.pct)} of the price, so the bike costs ${h.gbp(a.net)}. The thresholds in ${h.P.taxYear} are ${h.gbp(h.P.pretEtudiant.plan1.seuil)} for Plan 1, ${h.gbp(h.P.pretEtudiant.plan2.seuil)} for Plan 2, ${h.gbp(h.P.pretEtudiant.plan4.seuil)} for Plan 4 and ${h.gbp(h.P.pretEtudiant.plan5.seuil)} for Plan 5; a postgraduate loan adds 6% above ${h.gbp(h.P.pretEtudiant.pg.seuil)}. Whether paying less towards the loan is a real gain depends on whether you would ever repay it in full before it is written off.`;
    },
    faqs: (h) => [
      { q: 'Is lowering my student loan repayment a real saving?', a: 'Only if you would otherwise repay the whole loan. Many Plan 2 and Plan 5 graduates never will: the balance is written off after a fixed term. For them, a lower repayment this year is money kept for good. For someone on track to clear the loan, it only delays repayment and adds interest.' },
      { q: 'Does it matter if my pay is just above the threshold?', a: 'Yes. The 9% saving only applies to the part of the sacrifice that sits above the threshold. If a sacrifice takes you below it, the rest saves only tax and National Insurance; the calculator splits it. Pick your plan in the calculator to see the split.' },
      { q: 'Which plan do I have?', a: 'Your payslip shows the plan next to the deduction. As a rule, Plan 1 is for English and Welsh students who started before September 2012 and for Northern Ireland, Plan 2 for England and Wales from 2012, Plan 4 for Scotland, Plan 5 for England from August 2023.' },
    ],
    body: (h) => `<h2>Cycle to Work saving with a student loan, Plan 2</h2>
${tableSalaires(h, EX(h).prix, `A ${h.gbp(EX(h).prix)} e-bike, 12-month hire, England, Plan 2 student loan, ${h.P.taxYear}.`, 'ruk', 'plan2', [26000, 29000, 32000, 40000, 55000, 70000])}
<p>At ${h.gbp(29000)}, under the Plan 2 threshold, the loan plays no part. From ${h.gbp(32000)} the full 9% is added. Above ${h.gbp(h.P.ni.uel)}, the saving becomes 40% plus ${h.pc(h.P.ni.tauxHaut)} plus 9%: 51% of the price.</p>
<h2>Thresholds compared</h2>
${h.table(['Plan', 'Threshold a year', 'Rate'], Object.values(h.P.pretEtudiant).map((p) => [p.nom, h.gbp(p.seuil), h.pc(p.taux)]), `Student loan repayment thresholds, ${h.P.taxYear}.`, ['l', 'r', 'r'])}
<h2>When the lower repayment is really yours</h2>
<p>A student loan is not an ordinary debt. Plan 2 balances are written off thirty years after the April you were first due to repay, Plan 5 balances after forty. If you are on the way to clearing the loan before then, every pound not repaid this year is repaid later, with interest: the 9% is a delay, not a saving. If you will never clear it, the pound is gone for good and the saving is real. Most people cannot be sure which group they are in. A cautious reading is to judge the bike on the tax and National Insurance alone, and to treat the 9% as a bonus that may or may not last.</p>
<h2>What you will see on the payslip</h2>
<p>The repayment is worked out on each pay packet, not on the year. With a hire of ${h.gbp(150)} a month, the line "student loan" falls by about ${h.gbp(13.5)} as long as that month's pay stays above the monthly threshold. If your hours vary, some months will show the cut and others will not. A postgraduate loan is a separate line at 6%, and falls in the same way. Nothing has to be declared to the Student Loans Company: the employer reports the lower pay through PAYE, and your balance simply falls a little more slowly.</p>
<h2>Saving on the bike, or repaying faster?</h2>
<p>Some borrowers would rather clear the debt. Nothing stops you from taking the bike through the scheme and sending the 9% to the loan yourself, by a voluntary payment. Do that only if you are sure to repay in full, because voluntary payments are not given back when a balance is written off. For most graduates on ordinary pay, the money is better kept.</p>
<h2>If you have two loans</h2>
<p>With Plan 1 and Plan 2 together, you repay a single 9%, above the lower of the two thresholds. A postgraduate loan comes on top, at 6%, above its own threshold of ${h.gbp(h.P.pretEtudiant.pg.seuil)}. A basic rate taxpayer with an undergraduate and a postgraduate loan can therefore see 20%, ${h.pc(h.P.ni.taux)}, 9% and 6% leave each extra pound.</p>
<h2>Two employees, same bike</h2>
<p>Amira earns ${h.gbp(34000)} in Leeds and repays a Plan 2 loan; Tom earns the same in York and has no loan. Both take a ${h.gbp(1800)} commuter e-bike over twelve months. Tom's bike costs ${h.gbp(h.M.c2w({ prix: 1800, salaire: 34000 }).net)}; Amira's ${h.gbp(h.M.c2w({ prix: 1800, salaire: 34000, pret: 'plan2' }).net)}, because her loan repayment drops by ${h.gbp(1800 * 0.09)} over the year. Whether that is a gain for her depends on the loan's future, not on the bike. Check the other conditions on the ${h.a('cycle-to-work-scheme', 'scheme rules page')}, and the full cost on the ${h.a('cycle-to-work-calculator', 'calculator')}.</p>`,
  },
});

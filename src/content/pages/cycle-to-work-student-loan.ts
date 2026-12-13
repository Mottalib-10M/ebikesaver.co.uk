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
<h2>Two employees, same bike</h2>
<p>Amira earns ${h.gbp(34000)} in Leeds and repays a Plan 2 loan; Tom earns the same in York and has no loan. Both take a ${h.gbp(1800)} commuter e-bike over twelve months. Tom's bike costs ${h.gbp(h.M.c2w({ prix: 1800, salaire: 34000 }).net)}; Amira's ${h.gbp(h.M.c2w({ prix: 1800, salaire: 34000, pret: 'plan2' }).net)}, because her loan repayment drops by ${h.gbp(1800 * 0.09)} over the year. Whether that is a gain for her depends on the loan's future, not on the bike. Check the other conditions on the ${h.a('cycle-to-work-scheme', 'scheme rules page')}, and the full cost on the ${h.a('cycle-to-work-calculator', 'calculator')}.</p>`,
  },
});

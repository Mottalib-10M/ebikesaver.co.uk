import { defineGuide } from '../../lib/guide-types';
import { EX, tableNations, tableBandes } from '../../lib/blocs';

export default defineGuide({
  id: 'cycle-to-work-scotland',
  group: 'c2w',
  order: 30,
  cas: {
    liste: (h) => [28000, 35000, 45000].map((s) => { const e = h.M.c2w({ prix: 2000, salaire: s, nation: 'ecosse' }), r = h.M.c2w({ prix: 2000, salaire: s }); return { titre: `£2,000 bike on ${h.gbp(s)}`, reponse: `You pay ${h.gbp(e.net)}`, detail: `${h.gbp(r.net)} in England` }; }),
    outil: 'cycle-to-work-calculator', params: 'nation=ecosse&salaire=35000', texte: 'Work out my own bike, Scottish rates',
  },
  related: ['cycle-to-work-calculator', 'cycle-to-work-higher-rate', 'cycle-to-work-student-loan', 'electric-bike-laws-uk'],
  sources: ['taux', 'dftGuide', 'eim21667a'],
  en: {
    slug: 'cycle-to-work-scotland',
    nav: 'Scotland',
    card: 'Scottish taxpayers save more: the 21%, 42% and 45% bands start lower. Your figure with the Scottish rates.',
    title: 'Cycle to Work Scotland 2026-27: Saving at Scottish Tax Rates',
    description: 'Cycle to Work in Scotland: the saving at the six Scottish income tax rates for 2026-27, from 19% to 48%, plus National Insurance and the Plan 4 student loan.',
    h1: 'Cycle to Work in Scotland: the saving at Scottish rates',
    intro: () => `For Cycle to Work in Scotland, the saving follows the Scottish income tax bands, while National Insurance is the same as in the rest of the UK. Three salaries worked out below, before any fee to keep the bike, then yours.`,
    resume: (h) => {
      const s = h.M.c2w({ prix: EX(h).prix, salaire: 45000, nation: 'ecosse' }); const e = h.M.c2w({ prix: EX(h).prix, salaire: 45000 });
      return `If you live in Scotland you pay Scottish income tax, at the rates the Scottish Parliament sets, while National Insurance follows UK rules. In ${h.P.taxYear} there are six bands, and the 42% higher rate begins at ${h.gbp(h.P.impot.pa + (h.P.impot.ecosse[2][0] as number) + 1)} of pay, against ${h.gbp(h.P.ni.uel + 1)} in England. Between those two figures a Scottish taxpayer pays 42% income tax and still ${h.pc(h.P.ni.taux)} National Insurance on the last pound earned: 50% in all. That is the bracket where the Cycle to Work scheme pays best anywhere in the UK below six figures. A ${h.gbp(EX(h).prix)} e-bike on ${h.gbp(45000)} costs ${h.gbp(s.net)} in Scotland and ${h.gbp(e.net)} in England. Lower down, the 21% intermediate rate gives 29% with National Insurance, a point more than the English basic rate; the 19% starter and 20% basic rates give slightly less.`;
    },
    faqs: (h) => [
      { q: 'Is Cycle to Work worth more in Scotland?', a: `It depends on your pay. Below ${h.gbp(h.P.impot.pa + (h.P.impot.ecosse[1][0] as number))} the Scottish starter and basic rates (19% and 20%) give about the same saving as in England. From ${h.gbp(h.P.impot.pa + (h.P.impot.ecosse[1][0] as number) + 1)} the 21% intermediate rate adds a point, and between ${h.gbp(h.P.impot.pa + (h.P.impot.ecosse[2][0] as number) + 1)} and ${h.gbp(h.P.ni.uel)} the 42% higher rate plus 8% NI makes the saving 50%, against 28% in England. The calculator shows both figures.` },
      { q: 'Am I a Scottish taxpayer?', a: 'If your main home is in Scotland, yes, wherever your employer is. Your tax code then starts with S. Someone living in England and working in Scotland pays the rest-of-UK rates. If your code is wrong, HMRC corrects it once you tell them where you live; the calculator lets you choose the rates yourself.' },
      { q: 'Is National Insurance different in Scotland?', a: `No. Employee National Insurance is a UK tax: ${h.pc(h.P.ni.taux)} between ${h.gbp(h.P.ni.pt)} and ${h.gbp(h.P.ni.uel)}, ${h.pc(h.P.ni.tauxHaut)} above. Only income tax bands differ. So the whole difference in the saving between Scotland and the rest of the UK comes from income tax, which is why it is largest between the Scottish higher rate threshold and the upper earnings limit.` },
      { q: 'Which student loan do Scottish graduates have?', a: `Plan 4, with a repayment threshold of ${h.gbp(h.P.pretEtudiant.plan4.seuil)} in ${h.P.taxYear}. Above it, a sacrifice also cuts the 9% repayment; pick it in the calculator. Your plan depends on where and when you started your course, not where you live now; your payslip shows it.` },
      { q: 'Are the Scottish rates for 2027-28 known?', a: 'Not yet on this page: the Scottish Budget sets them each winter for the following April. We update the bands when they are published. Until then, the calculator uses the 2026-27 bands for the whole hire, which is close enough for a decision about a bike.' },
    ],
    body: (h) => `<h2>Cycle to Work in Scotland: the bands in pay terms</h2>
${tableBandes(h, 'ecosse', `Scottish income tax, ${h.P.taxYear}, with the Personal Allowance of ${h.gbp(h.P.impot.pa)} (it shrinks above ${h.gbp(h.P.impot.taperDebut)}).`)}
<p>HMRC publishes the Scottish bands as slices of taxable income; we add the Personal Allowance so that they read as gross pay. National Insurance adds ${h.pc(h.P.ni.taux)} up to ${h.gbp(h.P.ni.uel)} and ${h.pc(h.P.ni.tauxHaut)} above it.</p>
<h2>Scotland against the rest of the UK</h2>
${tableNations(h, EX(h).prix, `Net cost of a ${h.gbp(EX(h).prix)} e-bike, 12-month hire, ${h.P.taxYear}, no student loan.`)}
<p>The gap is widest between about ${h.gbp(h.P.impot.pa + (h.P.impot.ecosse[2][0] as number) + 1)} and ${h.gbp(h.P.ni.uel)}: there, a Scottish taxpayer saves 50% and an English one 28%. Below ${h.gbp(h.P.impot.pa + (h.P.impot.ecosse[1][0] as number))}, the starter and basic rates make Scotland a little less generous. Above ${h.gbp(h.P.impot.pa + (h.P.impot.ecosse[3][0] as number))}, the advanced rate of 45% and the top rate of 48% keep Scotland ahead.</p>
<h2>A worked example</h2>
<p>A staff nurse in Glasgow earning ${h.gbp(38000)} chooses a ${h.gbp(2500)} cargo-capable e-bike on an 18-month hire. The sacrifice is ${h.gbp(2500 / 18)} a month. Her last pounds of pay are taxed at 21% plus ${h.pc(h.P.ni.taux)}, so the bike costs her ${h.gbp(h.M.c2w({ prix: 2500, salaire: 38000, nation: 'ecosse', duree: 18 }).net)}. The same job in Newcastle would leave ${h.gbp(h.M.c2w({ prix: 2500, salaire: 38000, duree: 18 }).net)} to pay. If she keeps the bike after a four-year extended hire, HMRC's value adds ${h.gbp(2500 * h.P.c2w.rachat.plus500[4])}. </p>
<h2>The salary where Scotland changes everything</h2>
<p>A teacher in Dundee on ${h.gbp(48000)} is in the 42% band, and her English colleague is still at 20%. On a ${h.gbp(3099)} bike over a year, she pays ${h.gbp(h.M.c2w({ prix: 3099, salaire: 48000, nation: 'ecosse' }).net)}, he pays ${h.gbp(h.M.c2w({ prix: 3099, salaire: 48000 }).net)}. The difference, ${h.gbp(h.M.c2w({ prix: 3099, salaire: 48000 }).net - h.M.c2w({ prix: 3099, salaire: 48000, nation: 'ecosse' }).net)}, would buy a good lock, a helmet, a pair of panniers and a year of insurance. If your pay rises through that threshold during the year, a hire that starts after the rise saves more than one that starts before.</p>
<h2>If you move across the border</h2>
<p>Your tax residence follows your main home for the year, not the address of the office. Move from Carlisle to Gretna in the middle of a hire and HMRC treats you as Scottish for the whole tax year if you spent more of it there. Nothing changes in the hire itself: the monthly sacrifice stays the same, only the tax you no longer pay on it moves. Tell HMRC your new address, then look for the S on your next tax code, and check the first payslip that uses it. A wrong code is corrected later in the year, never lost.</p>
<p>The rest of the scheme works the same: ${h.a('cycle-to-work-scheme', 'rules')}, ${h.a('cycle-to-work-ownership-fee', 'end of hire')}, and the EAPC limits, identical in Scotland, on the ${h.a('electric-bike-laws-uk', 'rules page')}.</p>`,
  },
});

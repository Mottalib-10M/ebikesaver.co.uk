import { defineGuide } from '../../lib/guide-types';
import { EX, tableSalaires } from '../../lib/blocs';

export default defineGuide({
  id: 'cycle-to-work-higher-rate',
  group: 'c2w',
  order: 40,
  cas: {
    liste: (h) => [60000, 110000, 140000].map((s) => { const r = h.M.c2w({ prix: 4000, salaire: s }); return { titre: `£4,000 bike on ${h.gbp(s)}`, reponse: `You pay ${h.gbp(r.net)}`, detail: `${h.pc(r.pct)} saved` }; }),
    outil: 'cycle-to-work-calculator', params: 'salaire=60000', texte: 'Work out my own bike at the higher rate',
  },
  related: ['cycle-to-work-calculator', 'cycle-to-work-scotland', 'cycle-to-work-ownership-fee', 'best-electric-bike'],
  sources: ['taux', 'dftGuide', 'gel'],
  en: {
    slug: 'cycle-to-work-higher-rate',
    nav: 'Higher rate and 60%',
    card: '42% off at the higher rate, 62% between £100,000 and £125,140, 47% at the additional rate.',
    title: 'Cycle to Work Higher Rate 2026-27: 42%, 47% and the 60% Band',
    description: 'Cycle to Work for higher and additional rate taxpayers: 42% or 47% saved, and 62% in the band from £100,000 to £125,140 where the Personal Allowance goes.',
    h1: 'Cycle to Work at the higher rate, and in the 60% band',
    intro: () => `Cycle to Work at the higher rate: three salaries worked out below, before any fee to keep the bike. Between £100,000 and £125,140 each pound sacrificed also wins back Personal Allowance.`,
    resume: (h) => {
      const a = h.M.c2w({ prix: EX(h).prix, salaire: 60000 }); const b = h.M.c2w({ prix: EX(h).prix, salaire: 110000 }); const c = h.M.c2w({ prix: EX(h).prix, salaire: 150000 });
      return `Above ${h.gbp(h.P.ni.uel)} of pay, income tax is 40% and employee National Insurance only ${h.pc(h.P.ni.tauxHaut)}, so the Cycle to Work scheme saves ${h.pc(a.pct)} of the bike's price: a ${h.gbp(EX(h).prix)} e-bike costs ${h.gbp(a.net)}. Between ${h.gbp(h.P.impot.taperDebut)} and ${h.gbp(125140)}, the Personal Allowance is withdrawn at £1 for every £2 of income, so lowering your pay by £2 gives back £1 of tax-free allowance as well as the 40%. The marginal rate there is 60% of income tax plus ${h.pc(h.P.ni.tauxHaut)}: on ${h.gbp(110000)} the same bike costs ${h.gbp(b.net)}, ${h.pc(b.pct)} off. Above ${h.gbp(125140)} the additional rate of 45% applies and the saving is ${h.pc(c.pct)}. The thresholds are frozen until ${h.date(h.P.gel.jusqua)}, so more people drift into each band every year as pay rises. In Scotland the higher rate is 42% and starts far lower, which changes the sums for many professionals there.`;
    },
    faqs: (h) => [
      { q: 'Why do higher rate taxpayers only save 2% National Insurance?', a: `Because above the upper earnings limit, ${h.gbp(h.P.ni.uel)}, employee National Insurance falls from ${h.pc(h.P.ni.taux)} to ${h.pc(h.P.ni.tauxHaut)}. Income tax does the heavy lifting. So a higher rate taxpayer saves 40% plus 2%, 42% in all, against 28% for a basic rate taxpayer in England. In Scotland the higher rate is 42%, so the total there is 44% above the upper earnings limit.` },
      { q: 'Can a bike bring me back under £100,000?', a: 'Yes, a sacrifice lowers the income used for the taper. If a large sacrifice takes you below £100,000, the part below that figure only saves 40% plus 2%: the calculator handles the split. Pension contributions through salary sacrifice work the same way, and are usually larger.' },
      { q: 'Does it help with the child benefit charge?', a: 'The High Income Child Benefit Charge is based on adjusted net income, which a salary sacrifice reduces. That is a separate calculation we do not make here; ask HMRC or check your Self Assessment. Any reduction counts towards the same income figure.' },
      { q: 'Is a more expensive bike worth it at 60%?', a: 'Only if you would ride it. The fee to keep it at the end is paid from taxed pay, and at four years HMRC still values a bike of £500 or more at 7% of its price. Run the dearer and the cheaper bike through the calculator, fee included.' },
    ],
    body: (h) => `<h2>Cycle to Work higher rate saving by salary, for a dearer bike</h2>
${tableSalaires(h, 4000, `A ${h.gbp(4000)} e-bike on a 12-month hire, England, Wales or Northern Ireland, ${h.P.taxYear}, no student loan.`, 'ruk', 'aucun', [50000, 60000, 90000, 105000, 115000, 125000, 150000])}
<p>Look at the jump around ${h.gbp(h.P.impot.taperDebut)}. A ${h.gbp(4000)} sacrifice from ${h.gbp(105000)} straddles the threshold: the first ${h.gbp(5000)} of the reduction sits in the 60% zone, and only the part below ${h.gbp(h.P.impot.taperDebut)} would fall back to 40%. The table shows a sacrifice that stays inside the band saving 62%.</p>
<h2>Why the government example still works here</h2>
<p>The Department for Transport example puts a higher rate taxpayer's saving at 42%, made of 40% income tax and 2% National Insurance. Unlike its basic rate figure, that one is still right in ${h.P.taxYear}, because the National Insurance rate above the upper earnings limit has not changed. What it leaves out is the 60% band and the additional rate.</p>
<h2>Higher rate in Scotland</h2>
<p>A Scottish taxpayer reaches 42% at ${h.gbp(h.P.impot.pa + (h.P.impot.ecosse[2][0] as number) + 1)}, and the advanced rate of 45% at ${h.gbp(h.P.impot.pa + (h.P.impot.ecosse[3][0] as number) + 1)}. Between ${h.gbp(h.P.impot.pa + (h.P.impot.ecosse[2][0] as number) + 1)} and ${h.gbp(h.P.ni.uel)} that gives 50% with full National Insurance. See ${h.a('cycle-to-work-scotland', 'Cycle to Work in Scotland')}.</p>
<h2>Near £50,270, only part of the hire saves 42%</h2>
<p>The higher rate starts at ${h.gbp(h.P.ni.uel + 1)} in England, Wales and Northern Ireland. On ${h.gbp(52000)}, a ${h.gbp(4000)} sacrifice takes the first ${h.gbp(52000 - h.P.ni.uel)} out of the 40% band and the rest out of the 20% band, so the saving is ${h.pc(h.M.c2w({ prix: 4000, salaire: 52000 }).pct)}, not 42%. Spreading the hire over eighteen months puts more of it in the higher band: the same bike then saves ${h.pc(h.M.c2w({ prix: 4000, salaire: 52000, duree: 18 }).pct)}. It is one of the few cases where the length of the hire changes the total and not only the monthly amount.</p>
<h2>Bonus, pay rise, company car</h2>
<p>What counts is your taxable pay for the whole year, bonus and benefits included. If a bonus is due in March and pushes you above a threshold, a hire that runs through March saves at the rate the bonus is taxed. A company car or private health cover does not pass through the sacrifice but raises the income HMRC looks at for the Personal Allowance. Take the figure from your last P60, add what you expect this year, and type that total in the calculator. If two thresholds are close, run the sum twice, with and without the bonus, and take the lower saving for your decision. Pension contributions paid by salary sacrifice count in the same sum.</p>
<h2>What to buy with a bigger saving</h2>
<p>A larger saving makes a dearer bike cheaper in absolute terms, not cheaper in relative terms. A cargo bike that replaces a second car, or a commuter you ride every day, is where a 42% or 62% saving makes the most sense. Our ${h.a('best-electric-bike', 'model comparison')} lists makers' prices with the net cost, and the ${h.a('e-bike-vs-car', 'car comparison')} shows how quickly the bike pays back.</p>`,
  },
});

import { defineGuide } from '../../lib/guide-types';
import { EX, exC2W, tableSalaires } from '../../lib/blocs';

export default defineGuide({
  id: 'cycle-to-work-calculator', group: 'c2w', order: 5, outil: { mode: 'c2w' },
  related: ['cycle-to-work-scheme', 'cycle-to-work-ownership-fee', 'electric-bikes', 'cycle-to-work-scotland'], sources: ['taux', 'dftGuide', 'eim21667a'],
  en: {
    slug: 'cycle-to-work-calculator', nav: 'Calculator', card: 'Your bike, your salary: what it costs after tax, NI and the fee to keep it.',
    title: 'Cycle to Work Calculator UK 2026-27: Bike Cost After Tax',
    description: 'Cycle to Work calculator for 2026-27: type the bike price and your salary to see the income tax, National Insurance and student loan saved, and the final fee.',
    h1: 'Cycle to Work calculator: your bike, your salary',
    intro: () => `Type the price of the bike and your salary. The Cycle to Work calculator takes off income tax, National Insurance and student loan, then adds the fee if you keep the bike.`,
    resume: (h) => { const r = exC2W(h); return `The calculator follows the money in the order your payslip does. The price of the bike is divided by the months of the hire and taken from your gross pay; you stop paying income tax and National Insurance on that part, and the student loan repayment falls too if you are above your plan's threshold. The result is the cost of the hire if you hand the bike back. Choose to keep it and the fee HMRC accepts is added, from ${h.pc(h.P.c2w.rachat.plus500[0])} of the price after a year to ${h.pc(h.P.c2w.rachat.plus500[4])} after four. For the starting example, a ${h.gbp(EX(h).prix)} bike on ${h.gbp(EX(h).salaire)} in England, you pay ${h.gbp(r.net)} and save ${h.gbp(r.economie)}. It also warns you when the sacrifice would take your pay below the minimum wage, which no employer may accept. It does not know your employer's own rules, such as a maximum price or a list of shops, nor the effect on a pension worked out on your reduced pay. Nothing you type leaves your browser.`; },
    faqs: (h) => [
      { q: 'Which price should I type?', a: 'The total of what goes into the hire: the bike, plus the lock, the lights, the helmet or the panniers if you add them, VAT included. Use the price on the shop\'s quote. Some providers do not accept a sale price, or add a surcharge for certain brands; ask before you count on it.' },
      { q: 'Why is my saving not 32% or 42%?', a: `Because the rates have changed. Employee National Insurance is ${h.pc(h.P.ni.taux)} in ${h.P.taxYear}, so a basic rate taxpayer saves ${h.pc(0.2 + h.P.ni.taux)} and not the 32% still printed on many shop sites. A higher rate taxpayer saves ${h.pc(0.4 + h.P.ni.tauxHaut)}. If the price takes you across a threshold, the calculator splits it.` },
      { q: 'Does a longer hire save more?', a: 'It saves the same share but takes less each month, which helps when the sacrifice brings you close to the minimum wage. With a hire of more than a year, the saving on the later months follows the tax rates of those months; the calculator assumes they stay as they are today.' },
    ],
    body: (h) => `<h2>Cycle to Work calculator: the same bike on six salaries</h2>
${tableSalaires(h, 3000, `A ${h.gbp(3000)} e-bike, 12-month hire, England, Wales or Northern Ireland, ${h.P.taxYear}, no student loan, before any end-of-hire fee.`)}
<h2>Read the result with the rules</h2>
<p>A saving is only yours if your employer runs the scheme and the bike is a legal one. The ${h.a('cycle-to-work-scheme', 'scheme rules')} say who can join; the ${h.a('electric-bike-laws-uk', 'e-bike checker')} tells you whether a bike is a bicycle in law. The bike list gives a price to start from: ${h.a('electric-bikes', 'all e-bikes')}.</p>`,
  },
});

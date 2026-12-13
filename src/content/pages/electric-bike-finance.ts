import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'electric-bike-finance', group: 'costs', order: 5, outil: { mode: 'credit' },
  related: ['cycle-to-work-calculator', 'e-bike-grants', 'best-electric-bike-under-3000', 'electric-bike-insurance'],
  sources: ['tredz', 'v12', 'cca75', 'taux', 'eim21667a'],
  en: {
    slug: 'electric-bike-finance', nav: 'Finance', card: 'Monthly payment, interest and total, next to what Cycle to Work would cost.',
    title: 'Electric Bike Finance UK 2026: Monthly Cost vs Tax Saving',
    description: 'Electric bike finance in the UK: work out the monthly payment and interest at 0% or 14.9% APR, compare with Cycle to Work, and see what the 0% offers ask for.',
    h1: 'Electric bike finance: monthly payment and real total',
    intro: () => 'Electric bike finance is a loan arranged by the shop. Type the price, the deposit and the APR of the offer to see the payment, the interest, and the same bike through Cycle to Work.',
    resume: (h) => {
      const m = h.M.mensualite(2500, 36, 14.9);
      return `A shop's finance offer comes in two kinds. With 0% APR you pay the price of the bike in equal parts, and nothing more: £1,100 over 18 months is £61.11 a month. The shop pays the lender, so there is usually a minimum price, a deposit and a short term. At E-Bikeshop, for example, 0% runs from 6 to 24 months with a deposit of 20 to 50%. Over a longer time the loan carries interest, and 14.9% APR is a rate that both E-Bikeshop and Tredz print. On ${h.gbp(3000)} with ${h.gbp(500)} down, 36 months at 14.9% make ${h.gbp(m)} a month and ${h.gbp(m * 36 - 2500)} of interest. Compare that with Cycle to Work, where the tax you save is greater than any interest you avoid: the same bike costs an employee on ${h.gbp(32000)} about ${h.gbp(h.M.c2w({ prix: 3000, salaire: 32000 }).net)}, or ${h.gbp(h.M.c2w({ prix: 3000, salaire: 32000, rachatMois: 48 }).final)} if the bike is kept after four years. So the order to try is simple: Cycle to Work if your employer has it, then 0%, then interest, and a cheaper bike before a longer loan.`;
    },
    faqs: () => [
      { q: 'Can I get electric bike finance with bad credit?', a: 'Lenders decide case by case, after a credit check, and the shop cannot promise anything. A refusal leaves a trace on your file, so ask whether the first check is a soft one. Be wary of offers that advertise no check at all: look at the APR and the total to repay before you sign.' },
      { q: 'Is finance on an electric bike safer than paying cash?', a: 'In one way, yes. Under section 75 of the Consumer Credit Act, the lender shares responsibility with the shop for an item priced over £100 and up to £30,000, if the bike is not as described or never arrives. Instalment plans that are not regulated credit agreements may not give you this: ask.' },
      { q: 'Can I pay off the loan early?', a: 'With a regulated loan, yes, at any time, and the lender must then give you a rebate of part of the interest to come. Ask for the settlement figure in writing. With 0% there is nothing to gain, except to be free of the payments before you sell the bike or change jobs.' },
      { q: 'Can I combine Cycle to Work and finance?', a: 'Not on the same pound. The scheme needs the employer to own the bike during the hire, so you cannot finance it yourself. Some shops accept a Cycle to Work voucher for part of the price and a card for the rest; ask your provider, because many require the voucher to cover the whole bike.' },
    ],
    body: (h) => `<h2>Electric bike finance on a ${h.gbp(3000)} bike, ${h.gbp(500)} deposit</h2>
${h.table(['Months', '0% APR', '9.9% APR', '14.9% APR', 'Interest at 14.9%'], [12, 24, 36, 48].map((n) => [`${n}`, ...[0, 9.9, 14.9].map((a) => `${h.gbp(h.M.mensualite(2500, n, a))} a month`), h.gbp(h.M.mensualite(2500, n, 14.9) * n - 2500)]), `${h.gbp(2500)} borrowed. The APR is taken as a yearly effective rate, with no other fee. 0% is rarely offered beyond 24 months.`, ['l', 'r', 'r', 'r', 'r'])}
<h2>What real offers look like</h2>
<p>We read two British shops on 13 December 2026. ${h.src('v12', 'E-Bikeshop')}, which lends through V12 Retail Finance, offers 0% over 6 to 24 months and 14.9% on longer terms, with a deposit of at least 20%. ${h.src('tredz', 'Tredz')}, which works with Novuna, gives this example: £4,255.52 over 36 months at 14.9% APR is £145.38 a month, close to a thousand pounds of interest. Its PayPal Credit example is dearer, at 23.9% variable. These are representative rates: at least half of accepted customers get them, and yours can be higher. Our tool gives the same payments as both examples.</p>
<h2>Read four lines before you sign</h2>
<ol><li>The total amount payable, not the monthly one.</li><li>What happens when an interest-free or payment-free period ends: some plans then charge interest on the whole sum.</li><li>The fee for a late payment.</li><li>Who the lender is. The shop is only a broker; your contract is with the lender, which must be authorised by the Financial Conduct Authority.</li></ol>
<h2>Hire, subscription or loan?</h2>
<p>Some firms rent e-bikes by the month, repairs and theft cover included, and several London councils support a plan where the payments count towards buying the bike. Islington's starts at £100 a month for an e-bike, and you can stop after a month. It costs more than a loan over two years, and much less than a bike you find you do not ride. The councils we checked are on the ${h.a('e-bike-grants', 'grants page')}.</p>
<h2>If you are employed, do this sum first</h2>
<p>At 14.9%, finance adds to the price; Cycle to Work takes tax off it. The gap on a ${h.gbp(3000)} bike over three years is well over a thousand pounds for a basic rate taxpayer, and more for a higher rate one. The ${h.a('cycle-to-work-calculator', 'calculator')} does it with your salary, and the ${h.a('cycle-to-work-scheme', 'rules page')} says whether you can join. The self-employed cannot, and for them a 0% plan on a cheaper bike is often the sensible answer. We sell no credit and receive nothing from lenders.</p>`,
  },
});

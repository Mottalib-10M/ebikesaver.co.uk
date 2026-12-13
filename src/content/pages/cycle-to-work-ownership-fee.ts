import { defineGuide } from '../../lib/guide-types';
import { EX, tableRachat } from '../../lib/blocs';

export default defineGuide({
  id: 'cycle-to-work-ownership-fee',
  group: 'c2w',
  order: 20,
  outil: { mode: 'rachat' },
  related: ['cycle-to-work-calculator', 'cycle-to-work-scheme', 'cycle-to-work-leaving-job', 'e-bike-vs-car'],
  sources: ['eim21667a', 'dftGuide', 'taux'],
  en: {
    slug: 'cycle-to-work-ownership-fee',
    nav: 'End-of-hire fee',
    card: 'What it costs to keep the bike at 12 months, 18 months or after an extended hire, from the HMRC table.',
    title: 'Cycle to Work Ownership Fee UK 2026: What Keeping It Costs',
    description: 'Cycle to Work ownership fee at the end of the hire: HMRC values for bikes under and over £500 at 1 to 5 years, and what an extended hire saves you there.',
    h1: 'Cycle to Work ownership fee: the cost of keeping the bike',
    intro: () => `To work out the Cycle to Work ownership fee, type the price you paid and when you would buy the bike. The calculator applies the values HMRC accepts, by age and price, and shows them at every age.`,
    resume: (h) => {
      const p = EX(h).prix; const r = h.M.c2w({ prix: p, salaire: EX(h).salaire });
      return `At the end of a Cycle to Work hire the bike still belongs to your employer or its provider. If you want to own it, you buy it under a new agreement made at that time, and you must pay at least its market value, or the difference is taxed as part of your pay. HMRC publishes values it will accept without asking for evidence: ${h.pc(h.P.c2w.rachat.plus500[0])} of the original price after one year for a bike of £500 or more, ${h.pc(h.P.c2w.rachat.plus500[2])} after two years, ${h.pc(h.P.c2w.rachat.plus500[4])} after four, ${h.pc(h.P.c2w.rachat.plus500[5])} after five; for a bike under £500, ${h.pc(h.P.c2w.rachat.moins500[0])} after a year and a negligible value from five. For the ${h.gbp(p)} e-bike of our example, buying at twelve months adds ${h.gbp(p * h.P.c2w.rachat.plus500[0])} to a net cost of ${h.gbp(r.net)}; waiting until four years adds ${h.gbp(p * h.P.c2w.rachat.plus500[4])}. That is why most providers offer an extended hire before the sale.`;
    },
    faqs: (h) => [
      { q: 'Why can my employer not just give me the bike?', a: 'Because the tax exemption covers the hire, not a transfer. If the bike is given or sold below its value, the gap is a taxable benefit, reported on form P11D. A built-in promise to sell would make the agreement a hire purchase and remove the exemption.' },
      { q: 'What is an extended hire?', a: `A new hire, usually up to about four years from the start, with no further salary sacrifice. You keep riding, and at the end the bike is sold at the lower four-year value, ${h.pc(h.P.c2w.rachat.plus500[4])} for a bike of £500 or more. Some providers ask for that sum as a deposit when the extension starts.` },
      { q: 'Is the fee paid from gross pay?', a: 'No. Any payment to buy the bike comes from your taxed pay, so there is no saving on it. That is why a fee of a quarter of the price wipes out a good part of the scheme\'s advantage for a basic rate taxpayer.' },
      { q: 'Does the helmet count in the price?', a: 'Equipment fitted to the bike, such as lights and a bell, counts in the original price; equipment worn by the rider, such as a helmet, does not. The value can also be taken on the price without VAT, as long as VAT is then added to the result.' },
      { q: 'Can I hand the bike back instead?', a: 'Yes, handing it back is one of the three outcomes the guidance lists, with extending the hire and buying it. You then keep nothing and pay nothing more. It suits someone who only wanted a bike for a year, or whose new job is too far to cycle. Check with the provider how and where the bike is returned.' },
    ],
    body: (h) => {
      const p = EX(h).prix; const s = EX(h).salaire;
      const opt = [0, 12, 48].map((m) => { const r = h.M.c2w({ prix: p, salaire: s, rachatMois: m }); return [m === 0 ? 'Hand it back' : m === 12 ? 'Buy at 12 months' : 'Extend, buy at 4 years', h.gbp(r.net), h.gbp(r.frais), h.gbp(r.final), h.pc(r.pctFinal)]; });
      return `<h2>The Cycle to Work ownership fee in the HMRC table</h2>
${tableRachat(h, 'Values HMRC accepts at the end of the hire (EIM21667a), on the original price including VAT. 0 = negligible.')}
<p>The table applies only to bikes that kept the Cycle to Work exemption from the start, mainly used to travel to work. It does not apply to bikes with a special value: antiques, hand-built frames, a bike ridden by a famous rider. Between two points, the percentage slides down to the next one; providers usually work at the ages shown. A lower price can be agreed, but HMRC can then ask for evidence: photos of the bike's condition, its use, and prices of similar used bikes.</p>
<h2>Three endings for the same bike</h2>
${h.table(['At the end', 'Net cost of the hire', 'Fee', 'Total', 'Real saving'], opt, `A ${h.gbp(p)} e-bike, ${h.gbp(s)} salary in England, 12-month hire.`, ['l', 'r', 'r', 'r', 'r'])}
<p>Handing the bike back gives the best saving on paper, but you end with nothing: you have paid ${h.gbp(h.M.c2w({ prix: p, salaire: s }).net)} for a year of riding. The extended hire is what most people choose: ownership at the end, with a fee about a quarter of the one-year value. For a basic rate taxpayer that keeps most of the scheme's advantage; buying at twelve months keeps little of it.</p>
<h2>A cheaper bike is not always better off</h2>
<p>Under £500, the values are lower (${h.pc(h.P.c2w.rachat.moins500[0])} after a year, against ${h.pc(h.P.c2w.rachat.plus500[0])}), so a ${h.gbp(480)} bike costs ${h.gbp(480 * h.P.c2w.rachat.moins500[0])} to keep after a year and a ${h.gbp(520)} bike ${h.gbp(520 * h.P.c2w.rachat.plus500[0])}. Few e-bikes cost under £500, but a conversion kit fitted to your own bike can, if your employer's provider accepts it. Back to the full sum, fee included: the ${h.a('cycle-to-work-calculator', 'Cycle to Work calculator')}.</p>`;
    },
  },
});

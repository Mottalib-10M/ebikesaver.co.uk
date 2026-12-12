import { defineGuide } from '../../lib/guide-types';
import { tableSalaires } from '../../lib/blocs';
import { velo } from '../../lib/velos';
const V = velo('specialized-turbo-levo-4');

export default defineGuide({
  id: 'specialized-turbo-levo-4',
  group: 'models',
  order: 30,
  velo: V.slug,
  outil: { mode: 'c2w', prix: V.priceGBP!, modele: 'Specialized Turbo Levo 4 Alloy' },
  related: ['electric-mountain-bike', 'cycle-to-work-scheme', 'electric-bike-laws-uk', 'electric-bike-battery'],
  sources: ['taux', 'dftGuide', 'eapcFiche'],
  en: {
    slug: 'specialized-turbo-levo-4',
    nav: 'Specialized Turbo Levo 4',
    card: 'Full-suspension electric mountain bike, 840 Wh, 105 Nm: £4,799 RRP for the Alloy version.',
    title: 'Specialized Turbo Levo 4 UK 2026: Price, 840 Wh, Cost',
    description: 'Specialized Turbo Levo 4 Alloy in the UK: £4,799 RRP, 840 Wh battery, 105 Nm motor, 150 mm travel, and whether an eMTB fits the Cycle to Work commuting rule.',
    h1: 'Specialized Turbo Levo 4: price, and the commuting question',
    intro: (h) => `For the Specialized Turbo Levo 4, the calculator holds the Alloy version's UK list price, ${h.gbp(V.priceGBP!)}. Read the commuting rule below before you ask for it on Cycle to Work.`,
    resume: (h) => {
      const r = h.M.c2w({ prix: V.priceGBP!, salaire: 60000 });
      return `The Turbo Levo is Specialized's full-suspension electric mountain bike, now in its fourth generation. The Alloy version is listed at ${h.gbp(V.priceGBP!)} on Specialized's UK site, and was on sale at £4,079 on the day we read it. It has the Specialized 3.1 motor with ${V.torqueNm} Nm of torque, an ${V.batteryWh} Wh battery inside the frame, 150 mm of rear travel and mixed wheels, 29-inch at the front and 27.5-inch at the back. Specialized quotes a peak of 810 W; UK law judges an e-bike on its continuous rated power, ${h.P.eapc.watts} W at most, and on help that stops at ${h.P.eapc.mph} mph, figures the page we read does not print. On Cycle to Work a higher rate taxpayer on ${h.gbp(60000)} would pay about ${h.gbp(r.net)} for it over twelve months. The catch is the scheme's purpose: at least half the bike's use should be for journeys to work, which is a hard case to make for a bike built for trail centres.`;
    },
    faqs: (h) => [
      { q: 'Can I get a mountain bike on Cycle to Work?', a: `The scheme covers any cycle, but at least ${h.pc(h.P.c2w.trajetsQualifiants)} of its use should be for commuting. Some employers or providers accept mountain bikes, others refuse bikes that are plainly not for commuting. Ask your employer or provider before ordering one; the shop cannot decide for them.` },
      { q: 'Is 810 W legal on a UK e-bike?', a: `810 W is a peak figure. The rule is ${h.P.eapc.watts} W of continuous rated power; look at the plate on the frame, which should state the rated output. Specialized sells the Levo in the UK through its UK site, and the frame plate, not the advertising, is what an officer or insurer would look at.` },
      { q: 'How long does the Levo battery last?', a: 'Specialized claims up to five hours in Eco mode with a 280 Wh Range Extender added, for an 80 kg rider on hilly ground. It gives no distance, because climbing decides range off road. For the energy cost, a full charge of 840 Wh costs about 27p at the price cap.' },
    ],
    body: (h) => `<h2>What the Levo costs you, by salary</h2>
${tableSalaires(h, V.priceGBP!, `Turbo Levo 4 Alloy at its RRP of ${h.gbp(V.priceGBP!)}, 12-month hire, England, Wales or Northern Ireland, ${h.P.taxYear}.`, 'ruk', 'aucun', [32000, 45000, 60000, 90000, 115000])}
<p>At the sale price of £4,079, the costs fall in proportion. A Cycle to Work provider usually accepts the shop's price on the day, as long as the shop is in its network.</p>
<h2>The commuting rule</h2>
<p>The Department for Transport guidance asks that at least half the bike's use be for qualifying journeys. A Levo ridden to work on a rough route and to the trails at the weekend can meet it; one kept for weekends cannot. The rule is part of the conditions of the tax exemption, not a box ticked on a form.</p>
<h2>Charging and range</h2>
<p>A full charge of the ${V.batteryWh} Wh battery costs about ${h.num(h.M.coutCharge(V.batteryWh!), 1)}p at the price cap. Off road, range depends on climbing far more than distance: see the ${h.a('electric-bike-battery', 'battery page')}. Other mountain options: ${h.a('electric-mountain-bike', 'electric mountain bikes')}.</p>`,
  },
});

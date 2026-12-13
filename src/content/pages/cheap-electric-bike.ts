import { defineGuide } from '../../lib/guide-types';
import { EX } from '../../lib/blocs';

export default defineGuide({
  id: 'cheap-electric-bike',
  group: 'types',
  order: 50,
  grille: { max: 2000 },
  related: ['e-bike-throttle-uk', 'electric-bike-laws-uk', 'cycle-to-work-calculator', 'cycle-to-work-ownership-fee'],
  sources: ['taux', 'eapcFiche', 'lfb', 'eim21667a'],
  en: {
    slug: 'cheap-electric-bike',
    nav: 'Cheaper e-bikes',
    card: 'A cheap e-bike, or a dearer one through Cycle to Work for the same money? And the legal traps of bargain bikes.',
    title: 'Cheap Electric Bike UK 2026: Legal Checks, Tax Maths',
    description: 'Cheap electric bikes in the UK: why some bargain bikes are not legal e-bikes, the battery safety checks, and how Cycle to Work buys a dearer bike for less.',
    h1: 'Cheap electric bikes: legal checks, and a better deal after tax',
    intro: () => `Looking for a cheap electric bike in the UK? These are sold at £2,000 or less, offers included. Before paying for any bargain, check that it is legal; if your employer runs Cycle to Work, the same money buys a dearer bike.`,
    resume: (h) => {
      const m = h.M.prixMax(1000, { salaire: EX(h).salaire });
      return `A cheap e-bike is tempting, but two checks come before the price. The first is legal: some low-priced bikes sold online advertise motors well above 250 W, a throttle that drives the bike without pedalling, or speeds above ${h.P.eapc.mph} mph. Any of those makes the bike a motor vehicle in UK law, needing type approval, registration, insurance and a licence, unless the throttle bike is type approved. The second is safety: the London Fire Brigade warns that lithium-ion batteries can fail and burn quickly, and advises buying compliant products from reputable sellers and charging only with the supplied or maker-approved charger. Then comes the money. If your employer runs the Cycle to Work scheme, ${h.gbp(1000)} of your own money after tax, on ${h.gbp(EX(h).salaire)} in England, pays for a bike priced at about ${h.gbp(m)}: the scheme can turn a budget bike into a mid-range one. Without the scheme, a used bike from a shop that checks the battery is often a safer bargain than a new one from an unknown seller.`;
    },
    faqs: (h) => [
      { q: 'Are cheap e-bikes on marketplaces legal?', a: `Some are, some are not. Read the plate: ${h.P.eapc.watts} W rated, help stopping at ${h.P.eapc.mph} mph, and either no throttle beyond walking speed or a type approval. A "UK mode" that can be switched off does not count. If the listing only gives a peak figure, ask the seller for the rated power before paying.` },
      { q: 'Is a used e-bike a good idea?', a: 'It can be, from a shop that tests the battery and gives a warranty. A battery that has been dropped or damaged should not be used, the London Fire Brigade says. Ask for the battery\'s age and number of charges, a receipt, and whether the bike has been modified; a used bike cannot go through the Cycle to Work scheme.' },
      { q: 'What does an e-bike under £1,000 cost on Cycle to Work?', a: `A £900 bike costs a basic rate taxpayer about ${h.gbp(h.M.c2w({ prix: 900, salaire: EX(h).salaire }).net)} over twelve months in England. It is within the £1,000 limit that applies when the employer is not FCA-authorised. Add the fee if you buy it at the end: under £500, HMRC's value after a year is 18% of the price, at £500 or more it is 25%.` },
    ],
    body: (h) => `<h2>What your budget buys</h2>
${h.table(['Your money after tax', 'Basic rate, England', 'Higher rate', 'Scotland, 21%'], [600, 800, 1000, 1500].map((b) => [h.gbp(b), h.gbp(h.M.prixMax(b, { salaire: 32000 })), h.gbp(h.M.prixMax(b, { salaire: 60000 })), h.gbp(h.M.prixMax(b, { salaire: 35000, nation: 'ecosse' }))]), `Shop price a budget buys through Cycle to Work, 12-month hire, ${h.P.taxYear}, before any end-of-hire fee (salaries £32,000, £60,000 and £35,000).`, ['l', 'r', 'r', 'r'])}
<h2>Five checks on a cheap e-bike</h2>
<ol><li>Rated power on the plate: ${h.P.eapc.watts} W or less.</li><li>Assisted speed: ${h.P.eapc.mph} mph or 25 km/h.</li><li>Throttle: none, or walk assist only, or a type approval certificate.</li><li>Battery and charger from the maker, with a UK seller you can reach.</li><li>Brakes and lights that work in the dark and wet; a cheap bike saves most on those.</li></ol>
<h2>What this page does not list</h2>
<p>The cheapest e-bikes in Britain are sold by Halfords, Decathlon and online marketplaces, often under £1,200. We show a bike only with a photo under a free licence of that exact model and a price we could read, and we have neither for those. For the legal check, use the ${h.a('electric-bike-laws-uk', 'EAPC checker')}; for throttles, the ${h.a('e-bike-throttle-uk', 'throttle page')}; for the end of a hire, ${h.a('cycle-to-work-ownership-fee', 'the ownership fee')}: under £500, HMRC's value after a year is ${h.pc(h.P.c2w.rachat.moins500[0])}.</p>`,
  },
});

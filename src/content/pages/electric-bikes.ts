import { defineGuide } from '../../lib/guide-types';
import { VELOS_BRUTS } from '../../lib/velos';
import { tableModeles, EX } from '../../lib/blocs';
const N = VELOS_BRUTS.length, MARQUES = new Set(VELOS_BRUTS.map((v) => v.brand)).size;
const tri = VELOS_BRUTS.filter((v) => !v.priceSeen).sort((a, b) => a.priceGBP - b.priceGBP);

export default defineGuide({
  id: 'electric-bikes', group: 'models', order: 1, vue: 'catalogue',
  related: ['compare-electric-bikes', 'cycle-to-work-calculator', 'electric-bike-laws-uk'], sources: ['eapcFiche', 'taux'],
  en: {
    slug: 'electric-bikes', nav: 'All e-bikes', card: `${N} e-bikes sold in the UK, with photo, price, battery and weight.`,
    title: 'Electric Bikes UK 2026: Prices, Photos, Battery, Weight',
    description: `Electric bikes sold in the UK in 2026: ${N} models from ${MARQUES} brands with photo, price in pounds, battery and weight. Filter by brand, type, budget or battery size.`,
    h1: 'Electric bikes sold in the UK: prices and photos',
    intro: () => `${N} electric bikes sold in the UK, from ${MARQUES} brands, each with its photo, a price in pounds and its source. It is a selection, not the whole market.`,
    resume: (h) => `This list holds ${N} e-bikes from ${MARQUES} brands, from ${h.gbp(tri[0].priceGBP)} to ${h.gbp(tri[tri.length - 1].priceGBP)}. Each one had to pass three tests: it is sold in the UK as an electrically assisted pedal cycle, we could read a price in pounds on the maker's UK site, at a British dealer or in the cycling press, and there is a photo of that exact model under a free licence. ${VELOS_BRUTS.filter((v) => v.priceKind === 'maker').length} prices come from the makers, ${VELOS_BRUTS.filter((v) => v.priceKind === 'dealer').length} from dealers and ${VELOS_BRUTS.filter((v) => v.priceKind === 'press').length} from the press; the card says which, with the date. These rules leave out large parts of the market, above all the best sellers of Halfords and Decathlon, Giant, Raleigh and Haibike, for lack of a photo we may show. All prices are list prices. Where a bike was on offer the day we read it, the card mentions it, but the sums keep the list price so that every bike is compared on the same footing.`,
    faqs: (h) => [
      { q: 'Are all these bikes legal in the UK?', a: `All are sold as electrically assisted pedal cycles. For ${VELOS_BRUTS.filter((v) => v.eapc !== 'plate').length} of them, the maker, the dealer or Bosch prints the 250 W rating. For the other ${VELOS_BRUTS.filter((v) => v.eapc === 'plate').length}, the page we read does not print it: the plate on the frame must say 250 W and 25 km/h. We leave out speed pedelecs and bikes with a throttle that drives them alone.` },
      { q: 'What does an e-bike cost in 2026?', a: `In this list, half the bikes cost less than ${h.gbp(tri[Math.floor(tri.length / 2)].priceGBP)}. The least expensive is the ${tri[0].brand} ${tri[0].model}, at ${h.gbp(tri[0].priceGBP)}. Cheaper bikes exist in supermarkets and online, and some are sound, but check the plate, the battery maker and the seller's UK address before you buy one.` },
      { q: 'How often are the prices checked?', a: `They were read on 12 and 13 December 2026. For ${VELOS_BRUTS.filter((v) => v.priceSeen).length} bikes the only UK price we found is more than six months old: the card says "price seen in" with the month, and we neither rank nor compare it. There is no automatic update. Before you order, take the price on the shop's page that day, and put it in the calculator.` },
    ],
    body: (h) => `<h2>Which type first</h2>
<p>Start with the place, not the bike. A train or a small flat calls for a ${h.a('folding-electric-bike', 'folding e-bike')}; children or shopping for a ${h.a('cargo-bike', 'cargo bike')}; trails for an ${h.a('electric-mountain-bike', 'electric mountain bike')}; an ordinary commute for a ${h.a('electric-hybrid-bike', 'hybrid')}. Then look at the weight if there are stairs, and at the battery if the trip is long.</p>
<h2>Every bike, with its cost after tax</h2>
${tableModeles(h, `List prices; last column: through Cycle to Work on ${h.gbp(EX(h).salaire)} in England, bike handed back, over the shortest hire of 12 months or more that keeps the minimum wage.`)}`,
  },
});

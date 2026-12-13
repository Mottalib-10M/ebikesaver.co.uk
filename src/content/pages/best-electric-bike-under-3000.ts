import { defineGuide } from '../../lib/guide-types';
import { tableModeles, EX, lienVelo } from '../../lib/blocs';
import { velo } from '../../lib/velos';

export default defineGuide({
  id: 'best-electric-bike-under-3000', group: 'types', order: 52,
  grille: { max: 3000 },
  visible: (h) => `<h2 id="by-use" class="mb-2 scroll-mt-24 text-xl font-bold text-navy-900">Best electric bike under £3,000 for each use</h2>
<ul class="aides">${([['Stairs and a flat town', 'tenways-cgo600-pro', 'Tenways CGO600 Pro', '18 kg, belt'], ['Hills and a low frame', 'kalkhoff-image-3-advance', 'Kalkhoff Image 3 Advance', 'Bosch, 75 Nm'], ['Long commute', 'specialized-turbo-tero-4-eq', 'Specialized Turbo Tero 4.0 EQ', '710 Wh, equipped'], ['Rough roads, heavy loads', 'canyon-pathlite-on-7-suv', 'Canyon Pathlite:ON 7 SUV', '190 kg allowed in all'], ['Train and car boot', 'uto-pro20', 'UTO PRO20', 'folds, belt']] as const).map(([u, s, n, p]) => `<li><strong>${u}</strong>: ${lienVelo(h, velo(s), n)}, ${p}.</li>`).join('')}</ul>
<p class="text-sm text-navy-700">Chosen from the published figures. We have not ridden these bikes and earn nothing from them.</p>`,
  related: ['cheap-electric-bike', 'best-electric-bike', 'electric-bike-finance', 'compare-electric-bikes'],
  sources: ['taux', 'eim21667a', 'eapcFiche'],
  en: {
    slug: 'best-electric-bike-under-3000', nav: 'Under £3,000', card: 'What £3,000 buys in the shop: a motor at the pedals, a bigger battery, and by use.',
    title: 'Best Electric Bike Under £3,000 UK 2026: Choose by Use',
    description: 'Best electric bike under £3,000 in the UK: which one for hills, for trains, for children or for light weight, with prices read in December and cost after tax.',
    h1: 'Best electric bike under £3,000: one for each use',
    intro: () => 'There is no single best electric bike under £3,000, but there is one for your road. See <a href="#by-use" class="underline">our choice for each use</a>, or filter every bike we list at £3,000 or less, offers included.',
    resume: (h) => `Between £2,000 and £3,000 an e-bike changes nature. Below, the motor usually sits in a wheel, the battery holds 360 Wh or so and there are few gears. Above £2,500 you find a motor at the pedals from Bosch, Specialized or Bafang, 500 Wh or more, hydraulic brakes and a dealer who can read the electronics. For most people who ride to work on roads with some hills, that is the point where spending more stops paying. Our picks follow from the published figures and from use, since we have not ridden the bikes. For mixed roads and loads, the Canyon Pathlite:ON 7 SUV, with 600 Wh and 190 kg allowed in all. For a workhorse with a shop nearby, the Specialized Turbo Tero 4.0 EQ, with 710 Wh. For stairs and the flat, the Tenways CGO600 Pro at 18 kg. For the train, the UTO PRO20. For a low frame and hills, the Kalkhoff Image 3. Through Cycle to Work, a ${h.gbp(3000)} bike costs a basic rate taxpayer about ${h.gbp(h.M.c2w({ prix: 3000, salaire: EX(h).salaire }).net)}, before the fee to keep it.`,
    faqs: (h) => [
      { q: 'Is £3,000 too much for a first e-bike?', a: 'Not if it replaces daily trips by car or train; too much if you are not sure you will ride. Borrow or hire one for a month first, which several councils and shops offer. Then buy for the trips you made, not for those you imagined. A used bike from a dealer is the other sensible way in.' },
      { q: 'Why is a bike with a higher list price in the list?', a: 'Because its price on the day we read the page was under £3,000. The card shows both figures. Offers end without notice and may exist in one size only, so check before you travel. In our comparisons we always set list price against list price, since one maker\'s sale says nothing about its bike.' },
      { q: 'Does Cycle to Work let me go above £3,000?', a: `Often. If ${h.gbp(3000)} is what you can really spend, someone on ${h.gbp(32000)} could take a bike of about ${h.gbp(h.M.prixMax(3000, { salaire: 32000 }))} through the scheme, before the final fee. Your employer may set a limit of its own, and the sacrifice must leave you the minimum wage. The calculator checks both.` },
    ],
    body: (h) => `<h2>All of them, after tax</h2>
${tableModeles(h, `Bikes at ${h.gbp(3000)} or less at list price or on offer; last column at list price through Cycle to Work on ${h.gbp(EX(h).salaire)}.`, (v) => !v.priceSeen && (v.offerGBP ?? v.priceGBP) <= 3000)}
<h2>Keep some money back</h2>
<p>The bike is not the whole bill. Put aside about £100 for a good lock, the same for a helmet and lights if they are not included, and a service after the first three hundred miles. Insurance is not required, but a £3,000 bike locked in the street deserves it: see the ${h.a('electric-bike-insurance', 'insurance page')}. All of the equipment can go into a Cycle to Work hire with the bike.</p>
<h2>Two pairs people hesitate between</h2>
<p>At the top of this budget, ${h.a('specialized-turbo-tero-vs-canyon-pathlite-on', 'Turbo Tero or Canyon Pathlite:ON')} and ${h.a('canyon-pathlite-on-vs-kalkhoff-entice-3', 'Canyon or Kalkhoff Entice 3')}. Lower down, ${h.a('tenways-cgo600-pro-vs-heybike-ec-compact', 'Tenways CGO600 or Heybike EC Compact')}. Below £2,000, the checks on a bargain are on the ${h.a('cheap-electric-bike', 'cheaper e-bikes page')}. To spread the price without an employer, read ${h.a('electric-bike-finance', 'what finance costs')}.</p>`,
  },
});

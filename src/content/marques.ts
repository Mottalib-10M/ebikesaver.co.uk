/** Brand pages, for the brands with four bikes or more in the list. The cards come from data/velos.json; the text says what they share. */
import { defineGuide, type PageDef, type Helpers } from '../lib/guide-types';
import { VELOS_BRUTS, velo, type Velo } from '../lib/velos';
import { lienVelo } from '../lib/blocs';

interface T { nav: string; card: string; title: string; description: string; h1: string; intro: string; resume: (h: Helpers, l: Velo[]) => string; faqs: Array<{ q: string; a: string }>; body: (h: Helpers, l: Velo[]) => string }
const marque = (id: string, brand: string, order: number, t: T): PageDef => {
  const l = VELOS_BRUTS.filter((v) => v.brand === brand).sort((a, b) => a.priceGBP - b.priceGBP);
  return defineGuide({ id, group: 'brands', order, grille: { brand }, related: ['electric-bikes', 'compare-electric-bikes', 'cycle-to-work-calculator'], sources: ['eapcFiche', 'taux'], en: { ...t, slug: id, intro: () => t.intro, resume: (h) => t.resume(h, l), faqs: () => t.faqs, body: (h) => `${t.body(h, l)}\n${tableau(h, l, brand)}` } });
};
const tableau = (h: Helpers, l: Velo[], brand: string) => `<h2>${brand.replace('&', '&amp;')} electric bikes after tax</h2>
${h.table(['Model', 'List price', 'On £32,000', 'On £60,000'], l.map((v) => [lienVelo(h, v, v.model), h.gbp(v.priceGBP), h.gbp(h.M.c2w({ prix: v.priceGBP, salaire: 32000 }).net), h.gbp(h.M.c2w({ prix: v.priceGBP, salaire: 60000 }).net)]), `Cost through Cycle to Work, 12-month hire, England, Wales or Northern Ireland, ${h.P.taxYear}, no student loan, bike handed back.`, ['l', 'r', 'r', 'r'])}`;

export const MARQUES: PageDef[] = [
  marque('tern-electric-bikes', 'Tern', 400, {
    nav: 'Tern', card: 'Compact cargo bikes, from the Quick Haul to the GSD.',
    title: 'Tern Electric Bikes UK 2026: GSD, Quick Haul, Orox Prices',
    description: 'Tern electric bikes in the UK: Quick Haul, Quick Haul Long, GSD S10 and Orox S12 with photo, price in pounds, battery, weight, load and Cycle to Work cost.',
    h1: 'Tern electric bikes: which cargo bike for which load?',
    intro: 'Four Tern electric bikes with their UK prices. All are built to carry: what separates them is how much, and over what ground.',
    resume: (h, l) => `Tern makes compact cargo bikes: a long or short rack behind the rider, small wheels, and a frame tested for its load. The four shown here go from ${h.gbp(l[0].priceGBP)} to ${h.gbp(l[l.length - 1].priceGBP)}, and the prices come from Tern's own UK site. Read the maximum total weight before anything else, because it is what you pay for: 150 kg for the Quick Haul P9, 190 for the Quick Haul Long, 210 for the GSD and the Orox, bike and rider included. The P9 carries one child and the shopping; the Long and the GSD take two children on a rack rated for 90 and 100 kg. The Orox is the odd one out, with 29-inch wheels and wide tyres for tracks, more an expedition bike than a school bus. All four use a Bosch motor rated at 250 W, with help to 25 km/h, so all are ordinary bicycles in UK law.`,
    faqs: [
      { q: 'Is a used Tern a good buy?', a: 'The bikes hold up well, and their price with them. On a used one, ask for the age of the battery, the mileage on the display and the invoices. A bike that has carried two children for five years needs its brakes, wheels and stand looked at by a dealer before you agree a price.' },
      { q: 'Are the child seats included?', a: 'No. Tern sells the bike with its rack; seats, rails, footrests and rain covers are extra, and differ by model. Put them on the quote from the start: they can go into the Cycle to Work hire with the bike, and they can add several hundred pounds.' },
      { q: 'Does Tern sell lighter bikes?', a: 'Tern also makes folding bikes, with and without a motor, and the HSD, between the Quick Haul and the GSD. They are not in this list because we have no photo of them that we may use. The lightest Tern here is the Quick Haul P9, at 22.9 kg without its accessories.' },
    ],
    body: (h) => `<h2>How to choose between the four</h2>
<p>Add up what you will carry on an ordinary Tuesday: yourself, the children with their seats, the bags. Add the weight of the bike. If you reach 150 kg, leave the P9 aside. Then look at your storage: the Quick Haul and the GSD stand on their tail, which turns two metres of hallway into less than one. And if your route is a forest track, only the Orox was made for it.</p>
<p>Two detailed comparisons help with the most common hesitations: ${h.a('tern-gsd-s10-vs-benno-boost-evo-6', 'GSD or Benno Boost')} and ${h.a('tern-quick-haul-long-d9-vs-decathlon-e-three-500', 'Quick Haul Long or Decathlon E-Three 500')}. All the other cargo bikes are on the ${h.a('cargo-bike', 'cargo page')}.</p>`,
  }),
  marque('specialized-electric-bikes', 'Specialized', 410, {
    nav: 'Specialized', card: 'Vado, Tero, Porto and Levo: four uses, one motor family.',
    title: 'Specialized Electric Bikes UK 2026: Vado, Tero, Levo, Porto',
    description: 'Specialized electric bikes in the UK: Turbo Tero 4.0 EQ, Vado 3, Porto and Levo 4 with photo, price, battery, weight and what each costs on Cycle to Work.',
    h1: 'Specialized electric bikes: Vado, Tero, Porto or Levo?',
    intro: 'Specialized electric bikes carry the name Turbo. Four of them here, for the road, for mixed ground, for cargo and for the mountain.',
    resume: (h, l) => `Specialized builds its own motors with a partner and puts them in every Turbo bike, so the brand goes by use rather than by engine. The Tero 4.0 EQ, ${h.gbp(velo('specialized-turbo-tero-4-eq').priceGBP)}, is the all-rounder with wide tyres, a rack and mudguards. The Vado 3, ${h.gbp(velo('specialized-turbo-vado-3').priceGBP)}, is the long-distance commuter, with the largest battery of the three road bikes, 840 Wh. The Porto, ${h.gbp(velo('specialized-turbo-porto').priceGBP)}, is a short cargo bike rated for 200 kg in all. The Levo 4, ${h.gbp(velo('specialized-turbo-levo-4').priceGBP)} for the Alloy, is a full-suspension mountain bike. Prices are the list prices on Specialized's UK site, where offers are frequent. One point to check for yourself: the pages of the Tero and the Porto print a 250 W rated motor, those of the Vado 3 and the Levo 4 only a peak of 810 W. The law looks at the rating on the plate.`,
    faqs: [
      { q: 'What is the difference between Vado, Como and Tero?', a: 'The Vado is the sporty commuter for tarmac, the Como the upright comfort bike, the Tero the one with wide tyres and a suspension fork for mixed ground. The Como is sold in the UK too, but is not listed here for want of a photo we may show.' },
      { q: 'Can any bike shop repair a Specialized motor?', a: 'Brakes, tyres and gears, yes. The motor, the battery and the display are Specialized\'s own and go through its dealers, who have the software. Before you buy, find the nearest one, and ask how long it keeps a bike when a part has to come.' },
      { q: 'Do Specialized bikes go on offer?', a: 'Often. On the day we read the site, the Levo 4 Alloy was £4,079 against a list price of £4,799. We keep the list price in our sums so that brands are compared alike. When you are ready to buy, use the price of the day in the calculator.' },
    ],
    body: (h) => `<h2>Two bikes people hesitate between</h2>
<p>The ${h.a('specialized-turbo-tero-4-eq', 'Tero 4.0 EQ')} and the ${h.a('specialized-turbo-vado-3', 'Vado 3')} are ${h.gbp(velo('specialized-turbo-vado-3').priceGBP - velo('specialized-turbo-tero-4-eq').priceGBP)} apart. If part of your route is gravel, or if the budget matters, the Tero does everything you need. The Vado earns its price on long, hilly roads, where the bigger battery saves you a charge in the middle of the week. Against another brand, see ${h.a('specialized-turbo-tero-vs-canyon-pathlite-on', 'Turbo Tero or Canyon Pathlite:ON')}.</p>
<h2>A mountain bike on Cycle to Work</h2>
<p>At least half the use of a hired bike should be journeys to work. The ${h.a('specialized-turbo-levo-4', 'Levo 4 page')} explains why that is hard to argue for a trail bike, and what to ask your employer first.</p>`,
  }),
  marque('riese-muller-electric-bikes', 'Riese & Müller', 420, {
    nav: 'Riese & Müller', card: 'Premium German e-bikes from £4,029, and the Carrie cargo bike.',
    title: 'Riese & Müller Electric Bikes UK 2026: Prices and Weights',
    description: 'Riese & Müller electric bikes in the UK: Culture Mixte, Charger4, Delite4, Delite5 and Carrie with photo, UK price, Bosch battery, weight and cost after tax.',
    h1: 'Riese & Müller electric bikes: what the price buys',
    intro: 'Five Riese & Müller electric bikes with their UK prices. The German brand is among the dearest; this is what separates one model from the next.',
    resume: (h, l) => `Riese & Müller builds its bikes to order in Germany and sells them through dealers, which explains both the price and the wait. The five shown start at ${h.gbp(l[0].priceGBP)} for the Culture Mixte, the light town bike at 21.8 kg, and end at ${h.gbp(l[l.length - 1].priceGBP)} for the Delite5, which has suspension at both wheels. Between them, the Charger4 GT is the solid all-rounder with a suspension fork, the Delite4 GT the previous full-suspension model, and the Carrie a compact cargo bike with a folding box. All use Bosch motors rated at 250 W, and the brand's weights are honest to a fault: they are given for the smallest frame, battery included, without pedals. Four prices come from the maker's UK pages. The Carrie's comes from a London dealer, because the maker now sells its successor, the Carrie2. Add the options before you compare: the configurator starts from a bare bike.`,
    faqs: [
      { q: 'Why are Riese & Müller bikes so dear?', a: 'Frames made for heavy use, full equipment, Bosch motors, assembly to order and a small production. Whether it is worth it depends on the miles. For a bike that replaces a car every day, the price spreads over years; for a ride on Sundays, a bike at half the price will feel just as good.' },
      { q: 'Are the older models a bargain?', a: 'The Delite4 and the Charger4 are previous generations that the maker still sells. The motor and the comfort are close to the new ones, and the Delite4 costs £1,430 less than the Delite5 at list price. Check that your size is left, and ask for the year the battery was made.' },
      { q: 'Can I get one on Cycle to Work?', a: 'Yes, if your employer sets no lower limit and uses a provider authorised for hires above £1,000. Ask the dealer whether it takes your provider\'s voucher, because not all do for bikes built to order, and ask when the hire starts: on the order, or on delivery weeks later.' },
    ],
    body: (h) => `<h2>Suspension, or not</h2>
<p>The question that decides the price is the road. On good tarmac, the Culture Mixte is lighter, simpler and cheaper, and a wide tyre is comfort enough. On broken lanes and cobbles, a suspension fork like the Charger's spares your wrists. Suspension at the rear, on the Delite, is for long days and rough tracks; it adds weight, pivots to service and well over a thousand pounds. Ride your own worst street on each before you order, since the bike is built for you and does not come back.</p>
<h2>The Carrie among cargo bikes</h2>
<p>The Carrie is shorter than the big Dutch box bikes and its box folds flat. Compare it with them on the ${h.a('cargo-bike', 'cargo page')}. For the rest of the range, such as the Load, the Packster, the Multicharger or the Nevo, we have no free photo of the current models, so they are not listed.</p>`,
  }),
  marque('tenways-electric-bikes', 'Tenways', 430, {
    nav: 'Tenways', card: 'Belt drives and mid motors from £1,599.',
    title: 'Tenways Electric Bikes UK 2026: CGO600, CGO009, AGO Prices',
    description: 'Tenways electric bikes in the UK: CGO600 Pro, CGO009, AGO Air and AGO T with photo, price in pounds, battery, weight and what each costs on Cycle to Work.',
    h1: 'Tenways electric bikes: the two CGOs and the two AGOs',
    intro: 'Four Tenways electric bikes sold in the UK between £1,599 and £2,499. Two are light with one gear, two are comfortable with a motor at the pedals.',
    resume: (h, l) => `Tenways sells two families in Britain, and the choice is made by your hills. The CGO bikes are slim, with a single gear, a belt and a motor in the rear wheel: the CGO600 Pro, ${h.gbp(velo('tenways-cgo600-pro').priceGBP)} at list price, weighs about 18 kg with its mudguards, and the CGO009, ${h.gbp(velo('tenways-cgo009').priceGBP)}, about 21 kg with more electronics. The AGO bikes have the motor at the pedals, a low frame and an upright position: the AGO Air, ${h.gbp(velo('tenways-ago-air').priceGBP)}, with nine gears and a chain, and the AGO T, ${h.gbp(velo('tenways-ago-t').priceGBP)}, with a belt and stepless gears. On the flat, a CGO is lighter and needs almost no care. As soon as the road climbs, an AGO is worth its extra ten kilos. Prices come from the Tenways UK site, which often runs offers; the weights come from British dealers, because the maker gives two figures for each bike.`,
    faqs: [
      { q: 'Are Tenways bikes legal in the UK?', a: 'The models listed are sold with a 250 W rated motor and help that stops at 25 km/h, the UK limits, and without a throttle that drives them alone. Read the plate on the bike you receive all the same: it takes ten seconds and it is the only proof that counts.' },
      { q: 'Where can I try one?', a: 'Tenways sells online and through British dealers, whose list is on its UK site. Try before you buy if you can: the CGO bikes have a sporty position that does not suit everyone, and 31 kg for the AGO T is a figure to feel with your own arms.' },
      { q: 'Which Tenways for a long commute?', a: 'The AGO Air, for its 562 Wh battery and its gears. At 15 Wh a mile that is about 37 miles, enough for a week of short trips or two days of long ones. The CGO bikes have 360 to 374 Wh, and a single gear that tires you on a long ride into the wind.' },
    ],
    body: (h) => `<h2>Two comparisons already written</h2>
<p>Between the two step-through bikes, we have set out the case in ${h.a('tenways-ago-t-vs-ago-air', 'AGO T or AGO Air')}: the belt costs £500 and four kilos. Against another brand at the same price, see ${h.a('tenways-cgo009-vs-engwe-n1-pro', 'CGO009 or Engwe N1 Pro')}. The ${h.a('tenways-cgo600-pro', 'CGO600 Pro')} has its own page.</p>
<h2>List price and offers</h2>
<p>On 13 December 2026 the CGO600 Pro was on offer at £1,199. An offer is good news on the day you buy, and a poor basis for a comparison, so our tables keep the list price. With Cycle to Work, ask your provider whether it accepts a sale price from an online shop before you order the voucher. And remember the fee at the end: HMRC's value is a share of the original price of the bike, not of what it is worth to you.</p>`,
  }),
];

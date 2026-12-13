/** Model sheets for the bikes people look up most by brand (the four older sheets live in pages/). Figures come from data/velos.json. */
import { defineGuide, type PageDef, type PageText, type Helpers } from '../lib/guide-types';
import { velo, coutC2W, prixVu, type Velo } from '../lib/velos';
import { tableSalaires } from '../lib/blocs';

type Texte = Omit<PageText, 'slug' | 'nav' | 'resume' | 'faqs' | 'body' | 'intro'> & { intro: (h: Helpers, v: Velo) => string; resume: (h: Helpers, v: Velo) => string; faqs: (h: Helpers, v: Velo) => Array<{ q: string; a: string }>; body: (h: Helpers, v: Velo) => string };
const fiche = (slug: string, order: number, related: string[], t: Texte, sources = ['taux', 'eim21667a', 'eapcFiche']): PageDef => {
  const v = velo(slug);
  return defineGuide({ id: slug, group: 'models', order, velo: slug, related, sources, en: { ...t, slug, nav: `${v.brand} ${v.model}`, intro: (h) => t.intro(h, v), resume: (h) => t.resume(h, v), faqs: (h) => t.faqs(h, v), body: (h) => t.body(h, v) } });
};
const salaires = (h: Helpers, v: Velo, l: number[]) => tableSalaires(h, v.priceGBP, `${v.brand} ${v.model} at ${prixVu(v)}, 12-month hire, England, Wales or Northern Ireland, ${h.P.taxYear}, before any end-of-hire fee.`, 'ruk', 'aucun', l);

export const FICHES: PageDef[] = [
  fiche('tern-quick-haul-p9', 50, ['cargo-bike', 'tern-gsd-s10', 'cycle-to-work-scheme'], {
    card: 'Tern\'s lightest cargo bike: £3,100, 400 Wh, 22.9 kg, 150 kg in all.',
    title: 'Tern Quick Haul P9 UK 2026: Price, Weight, Cost After Tax',
    description: 'Tern Quick Haul P9 in the UK: £3,100 on Tern\'s site, 400 Wh Bosch battery, 65 Nm, 22.9 kg, 150 kg maximum weight, and its real cost through Cycle to Work.',
    h1: 'Tern Quick Haul P9: the cargo bike you can still lift',
    intro: (h, v) => `The Tern Quick Haul P9 costs ${h.gbp(v.priceGBP)} in the UK. It is the shortest and lightest way into a cargo e-bike from Tern, with one real limit: the load.`,
    resume: (h, v) => `The Quick Haul P9 is a short cargo bike, about as long as an ordinary one, with 20-inch wheels and a strong rear rack. Tern's UK site lists it at ${h.gbp(v.priceGBP)}, against ${h.gbp(velo('tern-quick-haul-long-d9').priceGBP)} for the Quick Haul Long and ${h.gbp(velo('tern-gsd-s10').priceGBP)} for a GSD S10. It weighs ${v.weightKg} kg, which Tern says may leave out the rack and mudguards; a GSD is over 14 kg heavier. The motor is Bosch's Performance Line with ${v.torqueNm} Nm and the battery holds ${v.batteryWh} Wh, for which Tern claims 33 to 65 miles. The limit to look at is the maximum total weight, ${v.maxKg} kg with rider and cargo: an 85 kg rider has about 40 kg left for a child and bags. The rear rack takes 50 kg, the optional front rack 20 kg. That suits one child and a school run, not two growing children.`,
    faqs: (h, v) => [
      { q: 'Can the Quick Haul carry two children?', a: `Tern rates the rear rack for 50 kg and the whole bike for ${v.maxKg} kg. One child seat and a bag fit within that; two school-age children soon do not. For two, look at the Quick Haul Long, rated 190 kg, or the GSD, rated 210 kg.` },
      { q: 'Does it fit in a lift or a small hallway?', a: 'Tern says it stores upright on its rear rack, which takes far less floor space than a longtail. Measure the height of the door and of the lift before relying on it, and empty the bags first: standing it up means lifting the front of a 23 kg bike.' },
      { q: 'Is the Quick Haul P9 legal in the UK?', a: `Tern states a European top assisted speed of 25 km/h, the UK\'s ${h.P.eapc.mph} mph, and Bosch rates its Performance Line motor at 250 W. No throttle is mentioned. That matches the rules for an ordinary bicycle; the frame plate confirms it.` },
    ],
    body: (h, v) => `<h2>What the Quick Haul costs you, by salary</h2>
${salaires(h, v, [26000, 32000, 45000, 60000])}
<h2>P9, Long or GSD</h2>
<p>The three Terns answer three family sizes. The P9 replaces an ordinary bike and adds a child or a week's shopping. The Long stretches the same idea for ${h.gbp(velo('tern-quick-haul-long-d9').priceGBP - v.priceGBP)} more, with Bosch's stronger Cargo Line motor and a 90 kg rack. The ${h.a('tern-gsd-s10', 'GSD')} adds a bigger frame, suspension and the option of a second battery. If you hesitate between two, weigh what you carry on your worst day, not on an average one.</p>
<h2>The hire and the minimum wage</h2>
<p>At ${h.gbp(v.priceGBP)} the sacrifice is ${h.gbp(v.priceGBP / 12)} a month over a year. Part-time pay may not leave room for that above the minimum wage; the ${h.a('cycle-to-work-scheme', 'rules checker')} tests your hours, and an 18-month hire brings it down to ${h.gbp(v.priceGBP / 18)}.</p>`,
  }),
  fiche('decathlon-btwin-e-three-500', 60, ['cargo-bike', 'tern-quick-haul-long-d9-vs-decathlon-e-three-500', 'e-bike-vs-car'], {
    card: 'The R500E\'s successor: 711 Wh, 39 kg, £2,799 seen in March 2026.',
    title: 'Decathlon E-Three 500 UK 2026: Longtail Price, Real Cost',
    description: 'Decathlon Btwin E-Three 500 longtail in the UK: £2,799 seen in March 2026, 711 Wh battery, 60 Nm hub motor, 39 kg, and its cost after the Cycle to Work saving.',
    h1: 'Decathlon Btwin E-Three 500: the longtail that replaced the R500E',
    intro: (h, v) => `The Decathlon E-Three 500 is a longtail with a big battery, launched at ${prixVu(v)}. Check today's price with Decathlon: we found no more recent one.`,
    resume: (h, v) => `The Btwin E-Three 500 is the longtail that replaced Decathlon's R500E in March 2026. The cycling site ebiketips gave its UK price on launch as ${h.gbp(v.priceGBP)}, with an opening offer of £2,499; we could not read Decathlon's own UK page, so check today's price there. For that money you get a large ${v.batteryWh} Wh battery, good for 31 to 50 miles according to Decathlon, a motor in the rear wheel with ${v.torqueNm} Nm, eight derailleur gears, hydraulic disc brakes and a built-in wheel lock. Two things separate it from a Tern or a Benno. The motor sits in the wheel, so it does not use the gears: on a steep street with two children, it works harder than a motor at the pedals. And at ${v.weightKg} kg the bike is one of the heavier ones to push, park or turn in a hallway. On flat or rolling streets, for school and shopping, neither may matter.`,
    faqs: (h, v) => [
      { q: 'What is the difference from the R500E?', a: `The E-Three 500 is its successor. ebiketips reports a bigger ${v.batteryWh} Wh battery, ${v.torqueNm} Nm of torque and the B\'Clip system for swapping seats, baskets and boxes in seconds. An R500E in a shop or second hand is the older bike: compare the batteries before paying the same.` },
      { q: 'How many children can it carry?', a: 'Decathlon sells the E-Three 500 for passengers and cargo and quotes a 170 kg payload according to the cycling press, without saying on the page we read how it splits between rider and rack. Ask in the shop for the rack limit, add up the children with their seats, and leave a margin.' },
      { q: 'Can I buy it on Cycle to Work?', a: 'It is a legal type of cycle, and its price is above £1,000, so your employer needs a scheme provider authorised by the FCA. Whether Decathlon takes your provider\'s voucher depends on the provider: ask it before you fall for the bike.' },
    ],
    body: (h, v) => `<h2>What the E-Three 500 costs you, by salary</h2>
${salaires(h, v, [24000, 32000, 45000, 60000])}
<h2>Against a longtail with a motor at the pedals</h2>
<p>Our ${h.a('tern-quick-haul-long-d9-vs-decathlon-e-three-500', 'comparison with the Tern Quick Haul Long D9')} sets the figures side by side: the Tern has its motor at the pedals and weighs ten kilos less, but has a smaller battery. On hills the Tern's drive is the argument; on the flat, the Decathlon's battery is.</p>
<h2>What a charge costs</h2>
<p>Filling ${v.batteryWh} Wh takes about ${h.num(h.M.coutCharge(v.batteryWh!), 0)}p of electricity at the price cap. Against a car on the same school run, the saving is in the fuel and the parking: the ${h.a('e-bike-vs-car', 'car comparison')} counts both.</p>`,
  }, ['taux', 'eim21667a', 'ofgem']),
  fiche('urban-arrow-family', 70, ['cargo-bike', 'urban-arrow-family-vs-gazelle-makki-load', 'electric-bike-insurance'], {
    card: 'The Dutch box bike: 50 kg, 250 kg in all, £5,899 seen in June 2025.',
    title: 'Urban Arrow Family UK 2026: Price, Weight, Cost After Tax',
    description: 'Urban Arrow Family in the UK: £5,899 for the Cargo Line, a price seen in June 2025, 50 kg, 250 kg maximum, 31 miles of range, and its Cycle to Work cost.',
    h1: 'Urban Arrow Family: what the box bike really costs',
    intro: (h, v) => `The Urban Arrow Family is the front-box bike most British parents picture first. The last UK price we found for the Cargo Line version is ${prixVu(v)}.`,
    resume: (h, v) => `The Urban Arrow Family is a Dutch front-loader: a foam box on an aluminium frame, between the rider and a small front wheel, with room for two or three children where you can see them. The price we use, ${prixVu(v)}, is the one Cycle Sprog printed for the Cargo Line version in its test; Urban Arrow's own site shows only euros. UK dealers now push the newer FamilyNext, which Fully Charged lists at £6,499, so ask for both. The bike weighs ${v.weightKg} kg empty and may weigh ${v.maxKg} kg loaded, which leaves about 200 kg for everyone on board. Urban Arrow gives an average range of 50 km, about 31 miles, a careful figure when most makers print their best case. It is 2.74 m long: the question to settle before the price is where it will sleep.`,
    faqs: (h, v) => [
      { q: 'Family or FamilyNext?', a: 'The FamilyNext is the newer design, and the one UK dealers such as Fully Charged show first, at £6,499 for the FamilyNext² Pro on 13 December 2026. The older Family keeps its place when a dealer has one at a lower price. Compare the motor, the battery and the rain cover included, not only the name.' },
      { q: 'Is it hard to ride?', a: `Most riders need a few minutes to get used to a front wheel far ahead of them. The weight, ${v.weightKg} kg, is felt when you push it or miss a start uphill, less once rolling. Try it loaded, on a street with a slope, before you sign a hire for a bike of this price.` },
      { q: 'Can a newborn ride in it?', a: 'The photo above shows a baby seat fixed in the box, and the reviewers carried a newborn with an adapter. Use only a seat and an adapter approved for the bike, take advice from your health visitor about the age, and keep the first rides short and smooth.' },
    ],
    body: (h, v) => `<h2>What the Family costs you, by salary</h2>
${salaires(h, v, [35000, 45000, 60000, 110000])}
<p>On ${h.gbp(32000)}, a twelve-month hire takes ${h.gbp(v.priceGBP / 12)} a month from gross pay, about ${h.gbp(coutC2W(v).mois)} from what reaches your account. Eighteen months make it easier to live with.</p>
<h2>A second car, or a box bike</h2>
<p>Families rarely buy an Urban Arrow instead of a bike; they buy it instead of a car. Put your own miles in the ${h.a('e-bike-vs-car', 'car comparison')}, then add the insurance, the tax and the MOT the second car costs you. Theft cover deserves the same care: see ${h.a('electric-bike-insurance', 'e-bike insurance')}.</p>
<h2>Before you sign the hire</h2>
<p>Ask the dealer for the length, the width and the turning circle, and chalk them on your drive. Ask who collects the bike if it breaks down: a 50 kg bike does not go in a hatchback.</p>
<h2>The other box</h2>
<p>The ${h.a('urban-arrow-family-vs-gazelle-makki-load', 'Gazelle Makki Load')} carries the same total weight, has a belt, and starts at ${h.gbp(velo('gazelle-makki-load').priceGBP)} on the maker's UK site in December 2026.</p>`,
  }),
  fiche('gazelle-makki-load', 80, ['cargo-bike', 'urban-arrow-family-vs-gazelle-makki-load', 'cycle-to-work-higher-rate'], {
    card: 'Front box with belt and stepless gears: £4,999, 250 kg in all.',
    title: 'Gazelle Makki Load UK 2026: Price, Battery, Real Cost',
    description: 'Gazelle Makki Load cargo e-bike in the UK: from £4,999 on Gazelle\'s site, 400 to 800 Wh batteries, 250 kg maximum, belt drive, and its Cycle to Work cost.',
    h1: 'Gazelle Makki Load: the box bike, priced after tax',
    intro: (h, v) => `The Gazelle Makki Load starts at ${h.gbp(v.priceGBP)} on Gazelle's UK site. Its siblings, the Makki and the Makki Connect, start lower and higher.`,
    resume: (h, v) => `The Makki Load is Gazelle's front-box cargo bike, sold in the UK from ${h.gbp(v.priceGBP)}. The same page offers a plain Makki from £4,299 and an anti-lock brake version from £5,999. What you pay for on the Load is upkeep you will not do: a belt instead of a chain, and an Enviolo hub with no fixed gears, which you can shift standing still at a red light with three children in the box. The Bosch Performance Line motor gives ${v.torqueNm} Nm; that is less than the 85 Nm cargo motors, enough for a town with ordinary hills. Gazelle sells it with a 400, 545 or 800 Wh battery, so ask which one the price includes. Bosch lists the bike at ${v.weightKg} kg, and it may weigh ${v.maxKg} kg in all, which leaves around 195 kg for rider, children and bags.`,
    faqs: (h, v) => [
      { q: 'Which battery should I take?', a: 'Gazelle offers 400, 545 and 800 Wh on the UK page. A loaded box bike can use 20 Wh a mile or more, so 400 Wh covers about 20 miles and 800 Wh about 40. Count your longest day, add winter, and take the size above if you cannot charge at home every night.' },
      { q: 'What does the belt change?', a: 'A belt needs no oil, does not rust and leaves trousers clean, and it lasts longer than a chain. It only works with a hub gear, which is why the Makki Load has an Enviolo. A puncture at the rear takes longer to fix: ask the dealer what a call-out costs.' },
      { q: 'Is the Makki Load legal as an e-bike?', a: `Gazelle gives a top assisted speed of 15 mph, under the UK limit of ${h.P.eapc.mph} mph, and Bosch rates the motor at 250 W. It is a bicycle in law: no licence, no registration, and cycle lanes are open to it, if they are wide enough.` },
    ],
    body: (h, v) => `<h2>What the Makki Load costs you, by salary</h2>
${salaires(h, v, [32000, 45000, 60000, 110000])}
<h2>Keeping it</h2>
<p>If you buy the bike when the hire ends, HMRC accepts ${h.gbp(v.priceGBP * h.P.c2w.rachat.plus500[0])} after one year or ${h.gbp(v.priceGBP * h.P.c2w.rachat.plus500[4])} after four. On a family bike you will keep until the children cycle alone, the four-year route is the one to ask about: ${h.a('cycle-to-work-ownership-fee', 'ownership fee')}.</p>
<h2>A test ride that tells you something</h2>
<p>Put the children in. Start on a slope, stop at a kerb, turn in a side street. An empty box bike rides well on any forecourt; it is the loaded one you are buying.</p>
<h2>Where it stands among box bikes</h2>
<p>The ${h.a('urban-arrow-family-vs-gazelle-makki-load', 'Urban Arrow Family')} has slightly more torque; its last UK price dates from June 2025. The three-wheelers, Chike and Cube, do not need balancing at a standstill, at ${h.gbp(velo('chike-e-kids').priceGBP)} and ${h.gbp(velo('cube-trike-family-hybrid').priceGBP)}. All are on the ${h.a('cargo-bike', 'cargo bike page')}.</p>`,
  }),
  fiche('vanmoof-s6', 90, ['electric-hybrid-bike', 'vanmoof-s6-vs-cowboy-cross', 'electric-bike-insurance'], {
    card: 'Connected city bike with automatic gears: £3,098, 487 Wh, 23 kg.',
    title: 'VanMoof S6 UK 2026: Price, Range, Cost on Cycle to Work',
    description: 'VanMoof S6 in the UK: £3,098, 487 Wh battery fixed in the frame, 37 to 93 miles claimed, 23 kg, what to ask before buying, and the Cycle to Work cost.',
    h1: 'VanMoof S6: price, range and what to ask first',
    intro: (h, v) => `The VanMoof S6 is sold at ${h.gbp(v.priceGBP)} in the UK. It is the first new model since the brand was bought out of bankruptcy.`,
    resume: (h, v) => `The S6 looks like every VanMoof, and that is the point: a straight tube, lights and battery hidden inside, a lock you kick shut. It came to the UK in April 2026 at ${h.gbp(v.priceGBP)}, the first new model since the company failed in 2023 and was taken over by a firm linked to McLaren Applied. The motor gives ${v.torqueNm} Nm, the three gears change by themselves, and VanMoof claims 37 miles at full power and 93 in the gentlest mode from a ${v.batteryWh} Wh battery. Two facts decide for many buyers. The battery stays in the frame: you bring the bike to the socket, not the battery to the flat, which rules out a third floor without a lift. And the parts are VanMoof's own, so repairs go through its partners: find out where the nearest one is before you pay. The weight is reported at ${v.weightKg} kg. Help stops at 15.5 mph.`,
    faqs: (h, v) => [
      { q: 'Is it safe to buy a VanMoof again?', a: 'The old Dutch company went bankrupt in 2023 and owners struggled to get parts. The bikes are now made by new owners and sold in Britain by retailers such as Fully Charged, which advertises a three-year warranty. Buy from a UK shop that does the repairs itself, and keep the invoice.' },
      { q: 'Can I charge it at work?', a: 'Only if the bike can stand next to a socket, since the battery does not come out. Ask your employer about the bike store before you order through Cycle to Work. On a commute of five miles each way, a charge can last one to two weeks, so a socket at home is enough for most.' },
      { q: 'S6 or S6 Open?', a: 'Same motor, battery and price. The S6 has a straight frame and 27.5-inch wheels, for riders from 5 ft 4; the Open has a low frame and 24-inch wheels, from 5 ft 1. If you carry a child seat or wear a long coat, the Open is easier to get on.' },
    ],
    body: (h, v) => `<h2>What the S6 costs you, by salary</h2>
${salaires(h, v, [27000, 32000, 45000, 60000])}
<h2>Theft: the hire goes on</h2>
<p>A VanMoof is recognised by everyone, thieves included. If it disappears during a Cycle to Work hire, the deductions from your pay carry on. The alarm and the tracking help, but they are not insurance: look at ${h.a('electric-bike-insurance', 'what cover is worth having')} and at ${h.a('cycle-to-work-leaving-job', 'what you still owe during the hire')}.</p>
<h2>One size, two frames</h2>
<p>VanMoof does not sell sizes: you are within the range of the straight frame or of the low one. At either end of it, ride the bike before you order, since the bars cannot be moved as freely as on an ordinary bike, and bring the shoes and the bag you commute with.</p>
<h2>Its natural rival</h2>
<p>The ${h.a('vanmoof-s6-vs-cowboy-cross', 'Cowboy Cross')} costs ${h.gbp(velo('cowboy-cross').priceGBP - v.priceGBP)} more and has a battery you can take out.</p>`,
  }),
  fiche('specialized-turbo-vado-3', 100, ['electric-hybrid-bike', 'specialized-turbo-tero-4-eq', 'electric-bike-laws-uk'], {
    card: 'The big-battery commuter: £3,599, 840 Wh, 105 Nm, 28.6 kg.',
    title: 'Specialized Turbo Vado 3 UK 2026: Price, 840 Wh, Cost',
    description: 'Specialized Turbo Vado 3 4.0 in the UK: £3,599, 840 Wh battery, 105 Nm motor, up to 93 miles claimed, 28.55 kg, and its real cost through Cycle to Work.',
    h1: 'Specialized Turbo Vado 3: the long-distance commuter',
    intro: (h, v) => `The Specialized Turbo Vado 3 4.0 is listed at ${h.gbp(v.priceGBP)} in the UK. It carries one of the largest batteries of any commuter e-bike here.`,
    resume: (h, v) => `The Vado is Specialized's road commuter, and the third generation borrows the motor of its mountain bike: ${v.torqueNm} Nm and an ${v.batteryWh} Wh battery, at ${h.gbp(v.priceGBP)} for the 4.0 version on the UK site. Specialized claims up to 150 km, about 93 miles; at a more realistic 15 Wh a mile, ${v.batteryWh} Wh gives 56. That is a week of commuting at five miles each way on one charge. The bike comes with a rack that takes 27 kg of child seat or bags. The price of all this is weight, ${h.num(v.weightKg!, 1)} kg, which you will notice on a step and not on the road. The product page prints a peak of 810 W. The law looks at the rated power, 250 W at most, which that page does not print: the plate on the frame settles it. Against the cheaper ${h.a('specialized-turbo-tero-4-eq', 'Tero 4.0 EQ')}, you pay ${h.gbp(v.priceGBP - velo('specialized-turbo-tero-4-eq').priceGBP)} for the newer motor and 130 Wh more.`,
    faqs: (h, v) => [
      { q: 'Vado 3 or Tero 4.0?', a: 'The Tero is the older, cheaper bike with a suspension fork and wide tyres, at home on towpaths and bridleways. The Vado 3 is the newer road commuter, with the stronger motor and the bigger battery. If your whole route is tarmac and hilly, the Vado; if part of it is gravel, try the Tero first.' },
      { q: 'Is an 810 W motor legal?', a: `810 W is the peak. The limit is ${h.P.eapc.watts} W of continuous rated power, and help must stop at ${h.P.eapc.mph} mph. Read the plate on the frame, or ask the shop to show it to you: it is the plate that counts if you are stopped, or if an insurer asks.` },
      { q: 'What does it cost to charge?', a: `About ${h.num(h.M.coutCharge(v.batteryWh!), 0)}p for a full charge at the price cap of ${h.P.energie.periode}. Once a week all year round, that is about ${h.gbp(h.M.coutCharge(v.batteryWh!) * 52 / 100)}. On an off-peak night rate it would be a third of that or less: type your own rate in the charging calculator.` },
    ],
    body: (h, v) => `<h2>What the Vado 3 costs you, by salary</h2>
${salaires(h, v, [28000, 32000, 45000, 60000, 110000])}
<h2>Who needs 840 Wh?</h2>
<p>Someone who rides ten miles each way in winter, on hills, and cannot charge at work. At 20 Wh a mile, the round trip uses 400 Wh, so the battery lasts two days with a margin. For five flat miles each way, half the battery would do and the bike would be lighter: the ${h.a('electric-bike-battery', 'battery page')} sizes it for your trip.</p>
<h2>Getting it home</h2>
<p>At nearly 29 kg the Vado needs a towbar rack rated for two heavy bikes, not a roof rack, and a ground-floor place to sleep. Ask the shop for the weight in your size.</p>
<h2>Keeping the bike</h2>
<p>HMRC's value is ${h.gbp(v.priceGBP * h.P.c2w.rachat.plus500[0])} after a year and ${h.gbp(v.priceGBP * h.P.c2w.rachat.plus500[4])} after four. The ${h.a('cycle-to-work-ownership-fee', 'ownership fee page')} explains why most providers suggest waiting.</p>`,
  }),
  fiche('uto-pro20', 110, ['folding-electric-bike', 'brompton-electric-g-line-vs-uto-pro20', 'cheap-electric-bike'], {
    card: 'The folder once called Eovolt: £2,999, belt drive, 21 kg.',
    title: 'UTO PRO20 (ex-Eovolt) UK 2026: Folding E-Bike, Real Cost',
    description: 'UTO PRO20, the former Eovolt Afternoon Pro, in the UK: £2,999, 353 Wh battery in the seatpost, belt, 21 kg, 43 miles claimed, and its Cycle to Work cost.',
    h1: 'UTO PRO20, formerly Eovolt: price and real cost',
    intro: (h, v) => `The UTO PRO20 is the folding e-bike Britain knew as the Eovolt Afternoon Pro. UTO's UK site lists it at ${h.gbp(v.priceGBP)}.`,
    resume: (h, v) => `Eovolt, a French maker of folding e-bikes, now trades as UTO, and its Afternoon Pro has become the PRO20. The bike in our photo still wears the old name. The UK price is ${h.gbp(v.priceGBP)}. Two ideas set it apart from a Brompton. The battery, ${v.batteryWh} Wh, is the seatpost itself: pull the saddle out and you carry it indoors to charge, with nothing left for a thief. And the drive is a belt with a two-speed hub that changes by itself, so there is no oil near your trousers and no lever to think about. On 20-inch wheels it rides like a small ordinary bike. The weight, ${v.weightKg} kg, is the figure to try for yourself: it folds in half rather than in three, and the package is wider than a Brompton's. UTO claims up to 70 km, about ${v.rangeMiles} miles. Help stops at 25 km/h with a 250 W motor, as UK law asks.`,
    faqs: (h, v) => [
      { q: 'Is UTO the same company as Eovolt?', a: 'Yes. The site presents itself as "UTO, ex Eovolt", and a separate UK shop sells spares for both generations. A new Eovolt Afternoon Pro still in a shop is the same family of bike: check the battery size and the year, and expect a lower price than for the PRO20.' },
      { q: 'What happens if the battery fails?', a: 'The battery is also the seatpost, so it has to be UTO\'s own: no other brand fits. That makes the price and the availability of a spare worth asking before you buy. The UK spares site lists batteries for both the older and the current bikes.' },
      { q: 'Does UTO sell cheaper folders?', a: 'Yes. On the day we read it, the UK site listed the ESS20 at £1,599, the OG16 at £1,799, the OG20 at £2,199 and the 16-inch PRO16 at £2,799. We show only the PRO20 because it is the one we have a free photo of.' },
    ],
    body: (h, v) => `<h2>What the PRO20 costs you, by salary</h2>
${salaires(h, v, [24000, 32000, 45000, 60000])}
<h2>Why 21 kg is the number to test</h2>
<p>Lift the bike as you would on your own trip: up a footbridge, onto a train, into a boot. If the lift is short, 21 kg is a nuisance; if it is a daily flight of stairs, look for a lighter folder or a lighter route. Taking the seatpost battery out first helps, but then you carry two things. And check your height against the size chart, since the seatpost that holds the battery also sets how high the saddle goes.</p>
<h2>Train, boot or cupboard</h2>
<p>Folding bikes are bought for a place: the luggage rack of a train, the boot of a car, the cupboard of a flat. Measure yours, then fold the bike in the shop and compare. If you change trains every day, the fold matters more than the ride; if the bike only sleeps in the hall, the ride matters more. Our ${h.a('brompton-electric-g-line-vs-uto-pro20', 'comparison with the Brompton G Line')} looks at both.</p>
<h2>The running cost</h2>
<p>A full charge costs about ${h.num(h.M.coutCharge(v.batteryWh!), 0)}p. The belt saves a chain and its oil. What remains is tyres, brake pads and, one day, a battery, which here costs more than a plain one because it is also the seatpost.</p>`,
  }, ['taux', 'eapcFiche', 'ofgem']),
  fiche('tenways-cgo600-pro', 120, ['cheap-electric-bike', 'electric-hybrid-bike', 'cycle-to-work-scheme'], {
    card: 'Light single-speed with a belt: £1,599 list, £1,199 on offer, 18 kg.',
    title: 'Tenways CGO600 Pro UK 2026: Price, Weight, Real Cost',
    description: 'Tenways CGO600 Pro in the UK: £1,599 list, £1,199 on offer in December 2026, 360 Wh, belt drive, 18 kg equipped, 62 miles claimed, cost on Cycle to Work.',
    h1: 'Tenways CGO600 Pro: the light commuter under £1,600',
    intro: (h, v) => `The Tenways CGO600 Pro has a UK list price of ${h.gbp(v.priceGBP)}, and was on offer at ${h.gbp(v.offerGBP!)} on 13 December 2026. Few e-bikes this light cost so little.`,
    resume: (h, v) => `The CGO600 Pro does without almost everything: no gears and no suspension. What is left is a slim bike of about ${v.weightKg} kg with its mudguards and lights, 16 kg without, that you can carry up a flight of stairs, which is rare with a motor. The belt replaces the chain, so there is nothing to oil. The motor is in the rear wheel, with a sensor that measures how hard you push; it gives ${v.torqueNm} Nm, plenty on the flat, short on a steep hill where a single gear leaves you working. The battery holds ${v.batteryWh} Wh and Tenways claims up to 100 km, about ${v.rangeMiles} miles; count on half that at full help. The UK site lists it at ${h.gbp(v.priceGBP)} and sold it at ${h.gbp(v.offerGBP!)} when we read it. It suits a flat city, a short commute and a home without a lift, and nobody who lives at the top of a hill.`,
    faqs: (h, v) => [
      { q: 'Can it climb hills with one gear?', a: 'Gentle ones. With a single gear and 40 Nm in the rear wheel, a long climb above about 8% becomes hard work, and you cannot change down. If your commute has one, try that very street before buying, or choose a bike with gears and a motor at the pedals.' },
      { q: 'Is it within the £1,000 Cycle to Work limit?', a: `No, neither at the list price nor at ${h.gbp(v.offerGBP!)}. An employer without FCA authorisation can only hire goods worth up to £1,000; most use a provider that has it. The list price is what our example uses; on offer, your cost falls in proportion.` },
      { q: 'CGO600, CGO600 Pro or CGO009?', a: `The plain CGO600 was £1,099 on the same day. The Pro has a battery you can take out. The CGO009, at ${h.gbp(velo('tenways-cgo009').priceGBP)}, is heavier, with connected functions. For most flat commutes the Pro is enough, and it is the lightest of the three to carry upstairs.` },
    ],
    body: (h, v) => `<h2>What the CGO600 Pro costs you, by salary</h2>
${salaires(h, v, [22000, 25000, 32000, 45000])}
<h2>List price or offer?</h2>
<p>We keep the list price in every sum, because offers come and go and a comparison needs the same basis for all. At ${h.gbp(v.offerGBP!)}, the example employee on ${h.gbp(32000)} would pay about ${h.gbp(h.M.c2w({ prix: v.offerGBP!, salaire: 32000 }).net)} instead of ${h.gbp(h.M.c2w({ prix: v.priceGBP, salaire: 32000 }).net)}. Check that your provider accepts an online shop and its sale price: some do not.</p>
<h2>What you give up at this price</h2>
<p>No gears, a small battery and a hard ride on broken tarmac, since there is no suspension and the tyres are slim. If your route has potholes or a canal path, a bike with wider tyres will feel better after a month, even if it is seven kilos heavier.</p>
<h2>Other bikes for the same money</h2>
<p>The ${h.a('cheap-electric-bike', 'cheaper e-bikes page')} lists what else is sold at £2,000 or less, with the legal checks to make on any bargain.</p>`,
  }),
];

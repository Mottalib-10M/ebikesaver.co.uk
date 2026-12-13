/** Written duels: two bikes a buyer really hesitates between (same use, neighbouring price). Photos, who leads and the table
 *  come from lib/duel.ts; here, only what the figures do not say. Order: types and brands most searched first. */
import { defineGuide, type PageDef, type Helpers } from '../lib/guide-types';
import { velo, nomVelo, prixVu, type Velo } from '../lib/velos';

interface T { title: string; description: string; h1: string; nav: string; card: string; intro: string; pour: [string, string]; resume: (h: Helpers) => string; faqs: Array<{ q: string; a: string }>; body: (h: Helpers) => string }
const duel = (id: string, a: string, b: string, order: number, type: string, t: T): PageDef => defineGuide({
  id, group: 'duels', order, duel: [velo(a).slug, velo(b).slug], pour: t.pour, related: ['compare-electric-bikes', type, 'cycle-to-work-calculator'], sources: ['taux', 'eapcFiche'],
  en: { ...t, slug: id, intro: () => `${t.title.split(' UK')[0]} ${t.intro}`, body: (h) => `${t.body(h)}\n${tableauDuel(h, velo(a), velo(b))}`, faqs: () => t.faqs },
});
const SALAIRES = [32000, 45000, 60000, 110000];
/** What each bike costs at four salaries, and what separates them once tax is off. */
const tableauDuel = (h: Helpers, a: Velo, b: Velo) => { const net = (v: Velo, s: number) => h.M.c2w({ prix: v.priceGBP, salaire: s, duree: 18 }).net; const vieux = [a, b].find((v) => v.priceSeen); return `<h2>${vieux ? 'Each bike after tax, by salary' : 'The gap after tax, by salary'}</h2>
${h.table(['Salary', nomVelo(a), nomVelo(b), ...(vieux ? [] : ['Difference'])], SALAIRES.map((s) => [h.gbp(s), h.gbp(net(a, s)), h.gbp(net(b, s)), ...(vieux ? [] : [h.gbp(Math.abs(net(a, s) - net(b, s)))])]), `Cost through Cycle to Work at ${vieux ? `the prices shown, the ${vieux.model}'s seen in ${vieux.priceSeen}` : 'the list prices'}, 18-month hire, England, Wales or Northern Ireland, ${h.P.taxYear}, no student loan, bike handed back.`, ['l', 'r', 'r', 'r'])}
<p>To keep the bike, add the fee: at the four-year value, ${h.gbp(a.priceGBP * h.P.c2w.rachat.plus500[4])} for the ${a.model} and ${h.gbp(b.priceGBP * h.P.c2w.rachat.plus500[4])} for the ${b.model}.</p>`; };
const p = (_h: Helpers, s: string) => prixVu(velo(s));
const ecart = (h: Helpers, a: string, b: string) => h.gbp(Math.abs(velo(a).priceGBP - velo(b).priceGBP));

export const DUELS: PageDef[] = [
  duel('brompton-electric-g-line-vs-uto-pro20', 'brompton-electric-g-line', 'uto-pro20', 200, 'folding-electric-bike', {
    nav: 'Brompton G Line or UTO PRO20', card: 'Two 20-inch folders: the fold against the price.',
    title: 'Brompton Electric G Line vs UTO PRO20 UK: Which Folder?',
    description: 'Brompton Electric G Line or UTO PRO20 in the UK: two 20-inch folding e-bikes compared on price, weight, battery and range, and what each costs after tax.',
    h1: 'Brompton Electric G Line or UTO PRO20: which folding e-bike?',
    pour: ['if you fold it for a train or an office every day, and roll it folded.', 'if it folds now and then, for a car boot or a cupboard, and you would rather not look after a chain.'],
    intro: 'is a choice between two folding e-bikes with 20-inch wheels and almost the same battery. One folds smaller; the other costs less and does without a chain.',
    resume: (h) => `On paper these two are close. Both have 20-inch wheels, a hub motor and a battery of about 350 Wh, so neither goes much further than the other, whatever the two makers claim. The gap is ${ecart(h, 'brompton-electric-g-line', 'uto-pro20')}: ${p(h, 'uto-pro20')} for the UTO, ${p(h, 'brompton-electric-g-line')} for the Brompton. What the extra money buys is the fold. The Brompton folds in three with the wheels together and rolls along on its rack, which matters on a busy platform; the UTO folds in half, quicker to understand, bulkier to stow. The Brompton is also lighter by over a kilo, and by four more once its front battery is unclipped for the stairs. The UTO answers with a belt, two gears that change by themselves and a battery hidden in the seatpost. If you board a train every day, the Brompton earns its price. If the bike goes from the hall to the street and now and then into a car boot, the UTO does the job for less.`,
    faqs: [
      { q: 'Which one is easier on a train?', a: 'The Brompton G Line: it folds in three, stands on its own and rolls when folded, and the battery bag comes off first. The UTO PRO20 folds in half and is wider. Operators set their own rules for bikes and batteries, so read your train company\'s cycle policy too.' },
      { q: 'Which one is cheaper to keep going?', a: 'The UTO has a belt, which needs no oil, and few gears to adjust. The Brompton has a chain, but spares and trained mechanics are in most British towns. The battery is the dear part on both: ask for its price before choosing.' },
      { q: 'Can I ride either one without the battery?', a: 'Yes, both are still bicycles when the battery is out or flat, but neither is light. With four gears the Brompton copes better with a slope; the UTO, with two, is fine on the flat only. Nobody would choose to do it for long: plan the charge rather than the effort.' },
    ],
    body: (h) => `<h2>Try this in the shop</h2>
<p>Ask for both bikes folded, side by side, and lift each with one hand while you hold a bag in the other. Then roll them ten yards: a folder that rolls is worth a kilo. Last, ride over a kerb and a speed bump, because 20-inch wheels tell you more there than on a smooth car park.</p>
<h2>What the figures leave out</h2>
<p>A folding bike is judged with your hands. Carry each one up the shop's stairs, fold it twice, and put it where it would travel. A Brompton is also easier to sell on: the used market for the brand is deep, and a known name helps when the hire ends. UTO changed its name from Eovolt, so a buyer may not recognise it.</p>
<h2>What the hire covers</h2>
<p>A bag for the Brompton, a carry cover for the UTO, a lock and lights can all go into the Cycle to Work package. On a folder the bag matters as much as the bike: it is what you hold on the train. Add it to the quote before the hire starts, since nothing can be added afterwards.</p>
<h2>The same question, cheaper</h2>
<p>If both are above your budget, the Heybike Helio F is listed at ${p(h, 'heybike-helio-f')} and weighs 18 kg. All three are on the ${h.a('folding-electric-bike', 'folding e-bike page')}. Sheets: ${h.a('brompton-electric-g-line', 'Brompton Electric G Line')} and ${h.a('uto-pro20', 'UTO PRO20')}.</p>`,
  }),
  duel('tern-gsd-s10-vs-benno-boost-evo-6', 'tern-gsd-s10', 'benno-boost-evo-6', 210, 'cargo-bike', {
    nav: 'Tern GSD or Benno Boost', card: 'Two longtails for children: same motor family, different frames.',
    title: 'Tern GSD S10 vs Benno Boost Evo 6 UK: Which Longtail?',
    description: 'Tern GSD S10 or Benno Boost Evo 6 in the UK: two longtail cargo e-bikes with 545 Wh Bosch batteries compared on price, load, wheels and Cycle to Work cost.',
    h1: 'Tern GSD S10 or Benno Boost Evo 6: which family longtail?',
    pour: ['if the bike sleeps in a hallway, standing on its tail, or carries two children close to the ground.', 'if you often ride it empty, on larger wheels, and can find one of the last Evo 6 on offer.'],
    intro: 'sets two longtails built for children against each other, with the same battery size and the same torque. The frames, the wheels and today\'s price make the difference.',
    resume: (h) => `Bosch supplies both: 85 Nm and a 545 Wh battery on each, so uphill and over distance they are twins. They differ in shape. The Tern rolls on 20-inch wheels with a long, low rack: the children sit close to the ground and the bike stays steady when one of them wriggles. The Benno uses larger wheels, 24 inches, sits higher and rides more like an ordinary bike when it is empty, which is most of the week. Tern rates the GSD for 210 kg in all, Benno the Boost for 200, close enough to call level. The list prices are close too, ${p(h, 'tern-gsd-s10')} against ${p(h, 'benno-boost-evo-6')}, but on 13 December 2026 the dealer Fully Charged was selling the Boost Evo 6, rails and cushions included, for £3,699, because the Evo 7 has replaced it. An offer is not a list price, and it ends with the stock; but if the one left suits you, it is worth a call before you decide.`,
    faqs: [
      { q: 'Why is the Benno so much cheaper in the shops?', a: 'It is the previous version: the Boost Evo 7 is out, at £5,995 at the same dealer. The Evo 6 keeps a full warranty when bought new from a dealer, but sizes and colours run out. Ask for the age of the battery, which starts to count on the day it is made.' },
      { q: 'Which is better for two older children?', a: 'Add up their weight with the seats and compare it with the rack limit, not with the total. Tern gives 100 kg for the rack of the GSD. For the Boost, Benno quotes 60 kg for the rear rack, which two eight-year-olds can pass.' },
      { q: 'Can both take a second battery?', a: 'Yes. Tern sells the GSD with one battery and a place for a second, and quotes up to 122 miles with two. The dealer sheet for the Boost also says it accepts two. A second battery adds about three kilos and a four-figure sum, so start with one and see how often you run out.' },
    ],
    body: (h) => `<h2>Try this in the shop</h2>
<p>Put the children on the rack and walk the bike round the shop before you ride it. The GSD keeps their weight low; on the Boost it sits higher, and you feel it when one leans. Then use the stand with everybody on board. It is the gesture you will repeat four times a day, and the one that decides between two good bikes.</p>
<h2>What is in the price</h2>
<p>The Boost on offer came with rails, cushions and wheel guards. On the Tern, those are extras, and a seat kit for two children can add several hundred pounds. Compare two quotes with the same equipment, and put all of it in the hire: it is taxed like the bike, that is, not at all.</p>
<h2>Parking them</h2>
<p>The GSD stands upright on its tail, a Tern habit, and its handlebar folds down: in a shared hallway that can decide everything. The Boost needs its full length on the floor.</p>
<h2>The hire, at either price</h2>
<p>At the list price, both take close to ${h.gbp(500)} a month from gross pay over a year, which many people spread over eighteen months; at £3,699 the Boost takes ${h.gbp(3699 / 12)}. Above £1,000, the employer needs a provider authorised by the FCA. Use the ${h.a('cycle-to-work-calculator', 'calculator')} with the price on your quote. More longtails and boxes: ${h.a('cargo-bike', 'cargo bikes')}. Sheet: ${h.a('tern-gsd-s10', 'Tern GSD S10')}.</p>`,
  }),
  duel('tern-quick-haul-long-d9-vs-decathlon-e-three-500', 'tern-quick-haul-long-d9', 'decathlon-btwin-e-three-500', 220, 'cargo-bike', {
    nav: 'Quick Haul Long or E-Three 500', card: 'Affordable longtails: a better drive, or a bigger battery.',
    title: 'Tern Quick Haul Long vs Decathlon E-Three 500 UK Compared',
    description: 'Tern Quick Haul Long D9 or Decathlon Btwin E-Three 500 in the UK: the two affordable longtails compared on price, motor, weight, battery and cost after tax.',
    h1: 'Tern Quick Haul Long D9 or Decathlon E-Three 500?',
    pour: ['if your street is steep, or if you have to turn the bike by hand.', 'if your streets are flat, your days long, and you charge at home every night or two.'],
    intro: 'compares two longtails that cost less than a GSD. The Tern has its motor at the pedals and weighs ten kilos less; the Decathlon has nearly twice the battery.',
    resume: (h) => `This is the choice of a family that wants a longtail without paying for a GSD. The Tern is listed at ${p(h, 'tern-quick-haul-long-d9')}; for the Decathlon we have only ${p(h, 'decathlon-btwin-e-three-500')}, so ask for today's before you weigh one against the other. The Decathlon has the larger battery by far, 711 Wh against 400. The Tern puts the effort elsewhere: a Bosch Cargo Line motor at the pedals, which climbs through the gears with 85 Nm, and a bike that weighs ${velo('tern-quick-haul-long-d9').weightKg} kg instead of ${velo('decathlon-btwin-e-three-500').weightKg}. In practice the street decides. On a flat route of several miles, the Decathlon goes further between charges; a motor in the wheel does not suffer there. On a short, steep school run with two children, the Tern pulls where the other strains, and it is the one you can turn round in a hallway. Tern rates the Quick Haul Long for 190 kg in all. We found no such total for the Decathlon, so ask in the shop before you plan a load around it.`,
    faqs: [
      { q: 'Which has the better after-sales service?', a: 'Different kinds. Decathlon repairs its own bikes in its own workshops, which are in most cities. Tern goes through independent dealers, and the motor is a Bosch, which many workshops can read. Choose the one with a workshop you can reach without the bike.' },
      { q: 'Can I add a bigger battery to the Tern?', a: 'Tern\'s UK page offers the D9 with a 500 Wh battery for £3,600, £100 more than the 400 Wh version. That narrows the gap with the Decathlon\'s 711 Wh without closing it. For long days, count about 20 Wh a mile with children on board.' },
      { q: 'Are both legal as ordinary e-bikes?', a: 'Tern prints a 25 km/h limit for Europe and Bosch rates the motor at 250 W. The press gives the same cut-off speed for the Decathlon; its rated power was not on the pages we read, so look at the plate. Neither has a throttle in the sources we read.' },
    ],
    body: (h) => `<h2>The hill test</h2>
<p>Take the steepest street between home and school. Ride up it on each bike with your real load, then stop halfway and start again. A motor at the pedals lets you change down and pull away; a motor in the wheel does not know you are in first gear. If both manage, let the price of the day decide.</p>
<h2>Range, counted the same way</h2>
${h.table(['', 'Battery', 'At 15 Wh a mile', 'At 20 Wh a mile'], ['tern-quick-haul-long-d9', 'decathlon-btwin-e-three-500'].map((s) => { const v = velo(s); return [`${v.brand} ${v.model}`, `${v.batteryWh} Wh`, `${h.num(v.batteryWh! / 15)} miles`, `${h.num(v.batteryWh! / 20)} miles`]; }), 'Our own estimate, the same use for both; a loaded longtail is nearer the last column.', ['l', 'r', 'r', 'r'])}
<h2>If neither fits</h2>
<p>With one child, the shorter ${h.a('tern-quick-haul-p9', 'Tern Quick Haul P9')} costs ${p(h, 'tern-quick-haul-p9')} and weighs under 23 kg. With three, look at a box bike on the ${h.a('cargo-bike', 'cargo page')}. Sheet: ${h.a('decathlon-btwin-e-three-500', 'Decathlon E-Three 500')}.</p>`,
  }),
  duel('urban-arrow-family-vs-gazelle-makki-load', 'urban-arrow-family', 'gazelle-makki-load', 230, 'cargo-bike', {
    nav: 'Urban Arrow or Gazelle Makki', card: 'Two Dutch box bikes: same load, a belt or a little more torque.',
    title: 'Urban Arrow Family vs Gazelle Makki Load UK: Which Box?',
    description: 'Urban Arrow Family or Gazelle Makki Load in the UK: two Dutch box bikes compared on price, weight, load and motor, and what each costs through Cycle to Work.',
    h1: 'Urban Arrow Family or Gazelle Makki Load: which box bike?',
    pour: ['if its dealer is the nearest one, and you plan to sell the bike on when the children have grown.', 'if you want a belt and a current price printed by the maker.'],
    intro: 'is a duel of two Dutch front-box bikes rated for the same total weight. The motors are close; the Gazelle has a belt and a current price from its maker.',
    resume: (h) => `Both come from the Netherlands, carry two or three children in front of you and may weigh 250 kg loaded. Both use the Enviolo hub, which shifts standing still. The Gazelle is ${p(h, 'gazelle-makki-load')} on its maker's UK site and adds a belt. The Urban Arrow, ${p(h, 'urban-arrow-family')} in the Cargo Line version tested in Britain, gives 85 Nm instead of 75, a small advantage with a full box on a hill. It is also four or five kilos lighter, which is little on a bike of 50. Beyond the figures, the Urban Arrow has been the reference in this class for over ten years, so second-hand buyers, spares and accessories are easy to find. Gazelle has a wide network of British dealers for its ordinary bikes, which may put a workshop closer to you. Our advice is dull and sound: take the one whose dealer is near, after a ride with your own children in the box.`,
    faqs: [
      { q: 'Will either fit through my front door?', a: 'Measure before you dream. Urban Arrow gives 274 cm long and 70 cm wide for the Family. A British front door opening is often about 76 cm, and the turn behind it is the hard part. Most owners keep the bike outside under a cover, with a ground anchor.' },
      { q: 'Are there cheaper box bikes?', a: 'On Gazelle\'s page the plain Makki starts at £4,299. A longtail such as the Tern Quick Haul Long carries two children from £3,500. Used box bikes hold their price well, but cannot be bought through Cycle to Work in the usual way, and the battery should be tested by a shop first.' },
      { q: 'Can one person park it alone?', a: 'Yes, with practice. Both have a wide double stand under the box: you step on it and pull the bike back. On a slope or with sleeping children it takes more care. Try it in the shop with the box loaded, and with the smaller of the two riders, not the larger.' },
    ],
    body: (h) => `<h2>Children grow</h2>
<p>A front box is at its best from birth to about seven. After that, two children fill it and the older one wants a bike of their own. Think about the years you will use it, and about the price it will fetch afterwards: this is a family bike you are likely to sell one day, and both brands sell well used.</p>
<h2>Two prices from two kinds of source</h2>
<p>The Gazelle price comes from the maker's UK site on 13 December 2026. The Urban Arrow price comes from a British review of June 2025, because the maker's site shows euros only. A dealer may quote less for a Family, or steer you to the FamilyNext at £6,499. Ask for a written quote for each with the same options: rain cover, belts, lock.</p>
<h2>What to insure</h2>
<p>At five thousand pounds and more, parked outside, a box bike deserves ${h.a('electric-bike-insurance', 'theft cover')}. During a Cycle to Work hire the deductions do not stop because the bike is gone. Sheets: ${h.a('urban-arrow-family', 'Urban Arrow Family')} and ${h.a('gazelle-makki-load', 'Gazelle Makki Load')}.</p>`,
  }),
  duel('specialized-turbo-tero-vs-canyon-pathlite-on', 'specialized-turbo-tero-4-eq', 'canyon-pathlite-on-7-suv', 240, 'electric-hybrid-bike', {
    nav: 'Turbo Tero or Pathlite:ON', card: 'Equipped all-rounders around £3,000: shop or online.',
    title: 'Specialized Turbo Tero vs Canyon Pathlite ON UK Compared',
    description: 'Specialized Turbo Tero 4.0 EQ or Canyon Pathlite:ON 7 SUV in the UK: two equipped all-terrain e-bikes compared on price, motor, battery and cost after tax.',
    h1: 'Specialized Turbo Tero 4.0 EQ or Canyon Pathlite:ON 7?',
    pour: ['if this is your first e-bike and you want a shop to fit it and look after it.', 'if you know your size, can finish the assembly, and want the Bosch motor for less.'],
    intro: 'compares two e-bikes for mixed roads, with rack, mudguards, lights and wide tyres, about £200 apart. One is sold in shops, the other online.',
    resume: (h) => `For about ${h.gbp(3000)} both give you a bike for tarmac in the week and tracks at the weekend, fully equipped. The Canyon costs ${ecart(h, 'specialized-turbo-tero-4-eq', 'canyon-pathlite-on-7-suv')} less and has the stronger motor, a Bosch Performance CX with 85 Nm, which an update through Bosch's app raises to 120. The Specialized has the larger battery at its base price, 710 Wh against 600, though Canyon also sells an 800 Wh version, and it is over two kilos lighter. The other difference is not in the table. Canyon sells online: the bike arrives in a box, you finish the assembly, and you send it back if the size is wrong. Specialized sells through shops that let you ride it, set it up and look after it. If you can build a bike and know your size, the Canyon is the better buy on paper. If this is your first e-bike, the shop is worth ${ecart(h, 'specialized-turbo-tero-4-eq', 'canyon-pathlite-on-7-suv')}.`,
    faqs: [
      { q: 'Does Canyon accept Cycle to Work vouchers?', a: 'It depends on your employer\'s provider, and the list changes. Ask the provider before you order, and ask too whether an online shop is accepted at all: some only work with shops on the high street. The same question is worth asking for a Specialized dealer.' },
      { q: 'Which one for a gravel towpath?', a: 'Either: both have a suspension fork and wide tyres. The lower frame of the Canyon in our photo is easier when you stop often, at gates for instance. The Tero is sold with a low frame as well, at the same price as the one shown.' },
      { q: 'How do I find my size for a bike sold online?', a: 'Measure your inside leg against a wall, with a book held level, and use Canyon\'s size guide with that figure and your height. If you fall between two sizes, ask their chat rather than guess. For the Specialized, the shop does it with you on the bike, which is part of what you pay for.' },
    ],
    body: (h) => `<h2>Service after the first month</h2>
<p>A new bike settles: cables stretch, bolts need a check, and the first service is usually free at the shop that sold it. With an online bike, book one at a Bosch workshop near you and count about the price of a good lock. Any Bosch dealer can update and diagnose the Canyon's motor. The Specialized's motor is the brand's own, so it goes back to a Specialized dealer.</p>
<h2>Weight and stairs</h2>
<p>Both are long bikes with wide bars: check the hallway too.</p>
<p>Neither is a bike to carry: 25.6 kg and 28 kg. If you have steps every day, look at the lighter commuters on the ${h.a('electric-hybrid-bike', 'hybrid page')}, some of them ten kilos below.</p>
<h2>Legal limits</h2>
<p>Specialized prints 250 W for the Tero's motor, Bosch 250 W for the Canyon's. Torque, 70, 85 or 120 Nm, is not limited by the law, so the update changes nothing to the status of the bike. Sheet: ${h.a('specialized-turbo-tero-4-eq', 'Specialized Turbo Tero 4.0 EQ')}.</p>`,
  }),
  duel('vanmoof-s6-vs-cowboy-cross', 'vanmoof-s6', 'cowboy-cross', 250, 'electric-hybrid-bike', {
    nav: 'VanMoof S6 or Cowboy Cross', card: 'Two connected city bikes, two ways to charge.',
    title: 'VanMoof S6 vs Cowboy Cross UK: City E-Bikes Compared',
    description: 'VanMoof S6 or Cowboy Cross in the UK: two connected city e-bikes compared on price, battery, weight, motor and charging, with the Cycle to Work cost of each.',
    h1: 'VanMoof S6 or Cowboy Cross: which connected e-bike?',
    pour: ['if the bike can reach a socket, and you want gears that change by themselves.', 'if you charge upstairs, or ride on cobbles and tracks.'],
    intro: 'compares two well-known connected city e-bikes. The VanMoof is lighter and cheaper; the battery of the Cowboy comes out.',
    resume: (h) => `Both brands sell the same promise: an e-bike that looks like one object, unlocks with a phone and needs no thought. They keep it differently. The VanMoof S6 costs ${p(h, 'vanmoof-s6')}, ${ecart(h, 'vanmoof-s6', 'cowboy-cross')} less, weighs about five kilos less and changes its three gears by itself. The Cowboy Cross has a single gear with a belt, a suspension fork and seatpost, wide tyres and a 540 Wh battery that you lift out and charge upstairs. That last point settles it for many flats: the VanMoof's battery stays in the frame, so the whole bike must reach a socket. On hills the VanMoof has the edge, with 68 Nm and gears against 45 Nm and one. Both companies have been through hard times, VanMoof as far as bankruptcy in 2023, and both use parts of their own. Before choosing on looks, find out who would repair each one in your town.`,
    faqs: [
      { q: 'Which is more comfortable on bad roads?', a: 'On paper the Cowboy Cross: it is the model of the range with suspension at the fork and the seatpost and with wide tyres, and it comes with a rack. The VanMoof S6 has a rigid frame; VanMoof sells a suspension seatpost as an extra. Ride both over the same cobbles.' },
      { q: 'What if the company fails?', a: 'The app, the phone key and the spares depend on the maker, and VanMoof owners lived through it in 2023. Learn how to unlock and ride the bike without the phone, buy from a UK dealer that repairs what it sells, and take a theft cover that does not rely on the tracking.' },
      { q: 'Which one is less likely to be stolen?', a: 'Neither is safe in the street. Both have an alarm and tracking, and both are easy to recognise and to sell. The VanMoof adds a lock built into the rear wheel. Use a real chain through the frame to a fixed point as well, and keep the bike indoors at night.' },
    ],
    body: (h) => `<h2>Three rides before you choose</h2>
<p>Ride each bike away from a traffic light, up your worst hill and over the roughest street you use. The first shows how the motor wakes up, the second whether one gear is enough for you, the third whether you need the Cowboy's suspension. Then pick the bike up by the frame: five kilos of difference is clear at once.</p>
<h2>Riding without the phone</h2>
<p>Both bikes are made around an app. Before you pay, ask to see the bike unlocked and ridden with the phone switched off, and ask what still works once the trial of the paid services ends. Cowboy and VanMoof both sell subscriptions for tracking and theft services on top of the bike. Write the yearly amount next to the price when you compare them: over a four-year hire it is no longer small. Then ask the seller for the cost of a replacement battery, the one part you are sure to need one day.</p>
<h2>Where the bike will charge</h2>
<p>Draw the path from the street to the socket. With a lift or a garage, both work. With stairs, only the Cowboy's 3.3 kg battery makes the trip easily. At work, ask whether the bike store has sockets.</p>
<h2>On Cycle to Work</h2>
<p>Both are above £1,000, so the employer needs an authorised provider. A stolen bike keeps costing you until the end of the hire, and these two are wanted: see ${h.a('electric-bike-insurance', 'insurance')}. Sheet: ${h.a('vanmoof-s6', 'VanMoof S6')}.</p>`,
  }),
  duel('tenways-cgo009-vs-engwe-n1-pro', 'tenways-cgo009', 'engwe-mapfour-n1-pro', 260, 'cheap-electric-bike', {
    nav: 'Tenways CGO009 or Engwe N1 Pro', card: 'City bikes under £2,000: belt or gears.',
    title: 'Tenways CGO009 vs Engwe N1 Pro UK: E-Bikes Under £2,000',
    description: 'Tenways CGO009 or Engwe MapFour N1 Pro in the UK: two city e-bikes under £2,000 compared on price, weight, motor and battery, and their cost after tax.',
    h1: 'Tenways CGO009 or Engwe MapFour N1 Pro, under £2,000?',
    pour: ['if your route is flat and you want nothing to adjust.', 'if you have hills, and have checked stock, repairs and the plate.'],
    intro: 'compares two city e-bikes of the same class with batteries of the same size. The Engwe has a carbon frame, gears and a motor at the pedals; the Tenways a belt.',
    resume: (h) => `Below ${h.gbp(2000)} you usually choose between a simple bike and a capable one. The Tenways CGO009 is the simple one: a belt, one gear, a motor in the rear wheel with 45 Nm, nothing to adjust. The Engwe N1 Pro is the capable one: seven gears, a motor at the pedals with 80 Nm, a carbon frame and a weight of 19 kg. On hills there is no contest. But two cautions come with the Engwe. Its price, ${p(h, 'engwe-mapfour-n1-pro')}, is the one given by the testers of T3, and on 13 December 2026 a London retailer showed the bike sold out, so check that it can still be bought, and for how much. And a frame in carbon does not forgive a fall or a badly tightened rack as aluminium does. The Tenways can be seen at several British shops, and its belt asks for almost no care. For a flat commute, that simplicity is worth more than the spare torque.`,
    faqs: [
      { q: 'Are these bikes legal in the UK?', a: 'Both are sold in Europe with a 250 W rated motor and help that stops at 25 km/h, which are the UK limits, and no throttle is mentioned in the sources we read. Engwe also sells models above those limits for other uses: check the plate of the exact bike delivered.' },
      { q: 'Who repairs an online brand?', a: 'Ask a workshop near you before buying: many refuse electric parts they cannot order. Tenways lists British dealers. Engwe is mostly sold online, with parts sent by post. Brakes, tyres and gears are standard on both, so ordinary repairs are not the problem.' },
      { q: 'Can I fit a child seat?', a: 'On the Tenways, only with a rack and a seat approved for it: ask the dealer for the pair that fits. On the Engwe, do not clamp anything to a carbon tube unless the maker says in writing that you may. If you carry a child every day, a bike with a factory rack is the better start.' },
    ],
    body: (h) => `<h2>Read the plate on delivery</h2>
<p>When you buy online, the bike that arrives is the one that counts, not the advert. Before the first ride, find the plate or the marking on the frame: it must give the rated power, 250 W at most, and the speed at which help stops, 25 km/h. If it says anything else, send the bike back while you still can. A distance purchase from a British seller can be cancelled within 14 days of delivery; from a seller abroad, returning a 20 kg parcel is your problem.</p>
<h2>The hidden cost of one gear</h2>
<p>A single gear is a pleasure on the flat and a problem on a hill, because the motor in the wheel slows down with you. Ride your steepest street, with your usual bag, before deciding. If it makes you stand on the pedals, take gears.</p>
<h2>Less money still</h2>
<p>The lighter ${h.a('tenways-cgo600-pro', 'Tenways CGO600 Pro')} was on offer at ${h.gbp(velo('tenways-cgo600-pro').offerGBP!)} on the same day. The ${h.a('cheap-electric-bike', 'cheaper e-bikes page')} has the others, and the checks to make on any bike bought online.</p>`,
  }),
  duel('trek-verve-plus-3-vs-kalkhoff-image-3', 'trek-verve-plus-3', 'kalkhoff-image-3-advance', 270, 'electric-hybrid-bike', {
    nav: 'Trek Verve+ 3 or Kalkhoff Image 3', card: 'Low-frame commuters with the same Bosch motor.',
    title: 'Trek Verve+ 3 vs Kalkhoff Image 3 UK: Step-Through Duel',
    description: 'Trek Verve+ 3 Lowstep or Kalkhoff Image 3 Advance in the UK: two comfortable e-bikes with a 75 Nm Bosch motor compared on price, weight and cost after tax.',
    h1: 'Trek Verve+ 3 Lowstep or Kalkhoff Image 3 Advance?',
    pour: ['if a Trek shop is near you, which is likely.', 'if you have found a dealer, and the price and the stated 150 kg limit suit you.'],
    intro: 'looks like a draw: same motor, almost the same battery, £151 apart. Between these two comfortable e-bikes, the weight, the gears and the nearest shop decide.',
    resume: (h) => `Here the table is nearly a mirror. Both have Bosch's Performance Line motor, rated 250 W with 75 Nm, and a battery of about 540 Wh, so they will climb and travel alike. Both are made to be easy: a low frame, an upright position, wide tyres, a rack, mudguards and lights. The Kalkhoff costs ${ecart(h, 'trek-verve-plus-3', 'kalkhoff-image-3-advance')} less at ${p(h, 'kalkhoff-image-3-advance')}. The Trek is about two kilos lighter, a difference you will notice on a kerb or a car rack, though the two weights are for different sizes. Kalkhoff prints a limit of 150 kg in all, bike included, on its UK page; we found no figure for the Trek at the dealer we read, and a heavier rider should ask. Trek has shops and dealers across Britain, Kalkhoff far fewer. When two bikes are this close, buy the one whose shop you will go back to, and the one whose saddle and bars suit you after half an hour.`,
    faqs: [
      { q: 'Are they suitable for shorter or older riders?', a: 'Yes, that is their purpose: you step through the frame instead of swinging a leg over the saddle, and you sit upright. Check that both feet reach the ground when you are on the saddle, and try to push the bike with the motor off: each weighs as much as a suitcase.' },
      { q: 'Can the batteries be bigger?', a: 'The Trek is sold with several sizes, up to 800 Wh; the dealer we read asks £375 more for that version at its list price. For a few miles a day, the standard battery lasts a week. The larger one is for touring or for hills with luggage.' },
      { q: 'Do they need a lot of servicing?', a: 'No more than any bike with a chain: tyres, brake pads, a chain from time to time, and a yearly check. Bosch dealers can read the motor of both, whatever the brand on the frame. That is one more reason to choose by shop rather than by badge.' },
    ],
    body: (h) => `<h2>Comfort is measured in minutes</h2>
<p>Both are sold as comfortable, and both are for ten minutes. Ask for a half-hour ride. Wrists, lower back and saddle speak after twenty minutes, not before. A shop can change a saddle, a stem or a seatpost for little money at the time of the sale, and those parts can go into the Cycle to Work hire with the bike. It costs more to put them right later.</p>
<h2>Who looks after it</h2>
<p>Find the nearest shop for each brand before you compare anything else, and ask how long a service takes in May. A bike you use every day and cannot have repaired within a week is a worse bike than its data sheet says.</p>
<h2>Two lines of small print</h2>
<p>The Trek price comes from Balfes Bikes, a British dealer, for the 2026 model in 545 Wh; the photo shows a 2024 bike, with the same frame. The Kalkhoff price comes from the maker's UK site. Ask each for a price that includes the first service.</p>
<h2>And after tax</h2>
<p>Because the prices are so close, Cycle to Work does not change the order. It changes what you can afford: the ${h.a('cycle-to-work-calculator', 'calculator')} shows it for your pay. Others of the same kind: ${h.a('electric-hybrid-bike', 'hybrid and commuter e-bikes')}.</p>`,
  }),
  duel('tenways-ago-t-vs-ago-air', 'tenways-ago-t', 'tenways-ago-air', 280, 'electric-hybrid-bike', {
    nav: 'Tenways AGO T or AGO Air', card: 'Same brand, belt or derailleur, £500 apart.',
    title: 'Tenways AGO T vs AGO Air UK: Belt or Gears, £500 Apart',
    description: 'Tenways AGO T or AGO Air in the UK: the belt-drive e-bike against the lighter one with a derailleur, compared on price, weight, battery and cost after tax.',
    h1: 'Tenways AGO T or AGO Air: is the belt worth £500?',
    pour: ['if the bike lives outdoors and nobody will ever oil a chain.', 'for nearly everyone else, above all if there are hills.'],
    intro: 'compares two step-through e-bikes of the same brand with a motor at the pedals. The AGO T has a belt and stepless gears; the AGO Air is lighter and cheaper.',
    resume: (h) => `Tenways sells two comfortable step-through bikes that look like sisters, ${ecart(h, 'tenways-ago-t', 'tenways-ago-air')} apart. The dearer AGO T, ${p(h, 'tenways-ago-t')}, has a belt and an Enviolo hub: no oil, no clicks, and you can change gear at a standstill. The AGO Air, ${p(h, 'tenways-ago-air')}, uses a chain and nine ordinary gears. On figures the cheaper one is ahead: nearly four kilos less, and a battery slightly larger, 562 Wh against 504. The testers of ebiketips found the AGO T heavy, at 31 kg on their own scales, and short of power on hills; they praised the way the AGO Air climbs. So the belt has to be something you really want: for a bike that sleeps outdoors, is ridden every day and never sees an oil can, it makes sense. For everyone else, the Air is the better bike of the two, and the difference pays for a good lock, a helmet and some years of chains.`,
    faqs: [
      { q: 'How much does a chain cost to maintain?', a: 'A drop of oil every week or two in winter, and a new chain every couple of thousand miles, a job for half an hour at a workshop. Over five years that stays well below £500. The belt\'s real advantage is cleanliness, not money.' },
      { q: 'Which one for a hilly town?', a: 'The AGO Air. Its motor is rated at 80 Nm by the dealers and works through nine gears, with a low one for climbing. The reviewers at ebiketips found the AGO T short of peak power on steep streets, as the hub absorbs part of the effort.' },
      { q: 'Can I get up a kerb with a 31 kg bike?', a: 'Yes, with the walk assist, a button that moves the bike at walking pace beside you, which UK law allows up to 3.7 mph. Without it, 31 kg is a real effort. If you have steps at home with no ramp, neither of these two is the right bike.' },
    ],
    body: (h) => `<h2>Where the belt earns its keep</h2>
<p>Salt, sand and rain destroy chains. If you live by the sea, keep the bike in a yard and ride all winter, a chain may last a season and a belt several years. If the bike sleeps indoors and you wipe the chain now and then, you will never earn the £500 back. Ask yourself how well you look after the bike you have today: the answer is usually honest.</p>
<h2>Riding position</h2>
<p>Both bikes put you upright, with a low frame you step through. The difference is in the hands: on the AGO T you turn a grip and the gear slides, on the Air you press a lever and it clicks. Beginners often prefer the first, experienced riders the second.</p>
<h2>Two weights for each bike</h2>
<p>Tenways gives a weight with and without accessories: 31 and 30 kg for the AGO T, 27.4 and 24.8 kg for the Air. We use the equipped one, since nobody removes the rack to ride to work. When you compare with another brand, check which of the two is printed.</p>
<h2>Within the same budget</h2>
<p>For the price of an AGO T you are close to ${p(h, 'canyon-pathlite-on-7-suv')} for a Canyon Pathlite:ON 7 with a Bosch motor, or ${p(h, 'kalkhoff-image-3-advance')} for a Kalkhoff Image 3. Put them face to face in ${h.a('compare-electric-bikes', 'your own duel')}.</p>`,
  }),
];

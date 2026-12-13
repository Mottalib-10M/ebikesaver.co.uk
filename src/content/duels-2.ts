/** Second series of written duels (2026-12-13): pairs people type in the search box ("vanmoof s6 vs tenways cgo009", "tern gsd vs
 *  quick haul long", "vado vs tero", "urban arrow vs tern gsd"…) or neighbours in use and price. Same shape as duels.ts. */
import type { Helpers } from '../lib/guide-types';
import { velo } from '../lib/velos';
import { duel, p, ecart } from './duel-outils';

const wh = (s: string) => velo(s).batteryWh!;
const milles = (h: Helpers, s: string, parMile: number) => h.num(wh(s) / parMile);

export const DUELS_2 = [
  duel('vanmoof-s6-vs-tenways-cgo009', 'vanmoof-s6', 'tenways-cgo009', 252, 'electric-hybrid-bike', {
    nav: 'VanMoof S6 or Tenways CGO009', card: 'Two clean city bikes, eleven hundred pounds apart.',
    title: 'VanMoof S6 vs Tenways CGO009 UK: Worth the Extra Money?',
    description: 'VanMoof S6 or Tenways CGO009 in the UK: two minimalist city e-bikes compared on price, battery, motor, gears and charging, with the cost through Cycle to Work.',
    h1: 'VanMoof S6 or Tenways CGO009: is the gap worth it?',
    pour: ['if your town has hills, and the bike can be wheeled to a socket.', 'if your route is flat and you want to carry the battery upstairs.'],
    intro: 'sets a famous name against a discreet rival. Both hide their wires; only the Tenways lets you take the battery out, and the VanMoof costs half as much again.',
    resume: (h) => `From across the street they are cousins: straight lines, no visible cables, a battery inside the tube. The VanMoof S6 is ${p(h, 'vanmoof-s6')} and the Tenways CGO009 ${p(h, 'tenways-cgo009')}, so the question is what ${ecart(h, 'vanmoof-s6', 'tenways-cgo009')} buys. First, gears: the VanMoof has three and changes them by itself, the Tenways has one. Second, push: 68 Nm against 45, which counts at every red light on a slope. Third, a battery a third larger, 487 Wh against 374. The Tenways answers with the one thing the VanMoof cannot do: its battery comes out, so the bike can sleep in a yard while the battery charges in the kitchen. It is also two kilos lighter and uses ordinary brakes and a common belt, where much of the VanMoof is made by VanMoof alone. On the flat, we would keep the money. On hills, the single gear becomes the reason to pay more.`,
    faqs: [
      { q: 'Which one is easier to have repaired?', a: 'The Tenways. Its brakes, belt and hub motor are of common makes, and several British dealers stock the brand. The VanMoof relies on parts of its own and on partners who have the tools. Fully Charged sells it in Britain; ask who would repair yours near home, and how long parts take.' },
      { q: 'Does the VanMoof go twice as far?', a: 'No. Its battery is about 30% larger, and that is the gain to expect. The claims of 93 miles and 53 miles are both for the gentlest help. At an ordinary 15 Wh a mile, count about 32 miles for the VanMoof and 25 for the Tenways, less in winter.' },
      { q: 'What about theft?', a: 'The VanMoof has a kick lock, an alarm and tracking, and it is also the one thieves recognise. The Tenways is less known and less protected. Either way, use a proper lock through the frame and take out insurance if the bike stays outside, because neither alarm brings a bike back.' },
    ],
    body: (h) => `<h2>The test is your steepest street</h2>
<p>Ride both up it from a standstill. If the Tenways gets you to the top without standing on the pedals, the VanMoof has little left to sell you except its looks and its name. If you have to push, or if you arrive at work in a sweat, the three gears are worth their price every morning.</p>
<h2>Where the bike sleeps</h2>
${h.table(['Your home', 'VanMoof S6', 'Tenways CGO009'], [['Garage or hall with a socket', 'fine', 'fine'], ['Shared yard, no socket', 'no way to charge it', 'take the battery indoors'], ['Flat upstairs, no lift', '23 kg to carry', '21 kg to carry, or the battery alone']], 'The VanMoof battery stays in the frame; the Tenways battery comes out.', ['l', 'l', 'l'])}
<h2>Two brands, two kinds of risk</h2>
<p>VanMoof went bankrupt in 2023 and was rebuilt by new owners; the S6 is their first model and has little history. Tenways is younger, with no such episode, but no long record either. In both cases, buy from a British retailer that answers the phone, and keep the invoice: your rights are against the shop, not against the maker. Other rivals at this price: ${h.a('vanmoof-s6-vs-cowboy-cross', 'VanMoof or Cowboy')} and ${h.a('tenways-cgo009-vs-engwe-n1-pro', 'Tenways or Engwe')}. Sheet: ${h.a('vanmoof-s6', 'VanMoof S6')}.</p>`,
  }),
  duel('tern-gsd-s10-vs-quick-haul-long-d9', 'tern-gsd-s10', 'tern-quick-haul-long-d9', 212, 'cargo-bike', {
    nav: 'Tern GSD or Quick Haul Long', card: 'Same brand, same motor torque: what the GSD adds.',
    title: 'Tern GSD vs Quick Haul Long UK: Which Tern for a Family?',
    description: 'Tern GSD S10 or Tern Quick Haul Long D9 in the UK: the two family longtails of the brand compared on price, load, battery, weight and Cycle to Work cost.',
    h1: 'Tern GSD or Quick Haul Long: which family longtail?',
    pour: ['if you want a suspension fork, stronger brakes or room for a second battery, for long days with a full rack.', 'if 90 kg on the rack is enough: two young children and their bags. Same motor, for much less.'],
    intro: 'is the choice inside one family of bikes. Both carry two children and stand on their tail; the GSD costs much more.',
    resume: (h) => `Tern sells two longtails for families, and the cheaper one is closer to the other than the price suggests. Both have a Bosch Cargo Line motor with 85 Nm, 20-inch wheels, and the trick of standing upright in a corner. The Quick Haul Long D9 is ${p(h, 'tern-quick-haul-long-d9')}, the GSD S10 ${p(h, 'tern-gsd-s10')}: ${ecart(h, 'tern-gsd-s10', 'tern-quick-haul-long-d9')} of difference. The GSD puts it into a stiffer frame rated for 210 kg instead of 190, a rack for 100 kg instead of 90, a suspension fork, stronger brakes, a 545 Wh battery instead of 400 and a place for a second one. The Quick Haul Long weighs eight kilos less, which you feel each time you lift it onto its tail. For two children under eight on city streets, it does the same job. The GSD makes sense when the load is near the limit every day, or when the children will still be on board at ten.`,
    faqs: [
      { q: 'Do the accessories fit both?', a: 'Many do, since Tern shares its racks and fittings across models, but not all: some rails, footrests and shelters are made for one length of rack. Ask the dealer for the part number for your exact bike, and have the seats mounted before you take it home.' },
      { q: 'Can I fit a bigger battery to the Quick Haul Long?', a: 'Tern offers it with a 500 Wh battery for £3,600, £100 more. It has no place for a second battery, unlike the GSD. If your day goes beyond twenty miles with children on board, that is the strongest argument for the dearer bike.' },
      { q: 'Which one keeps its value?', a: 'The GSD has been on sale longer and is the name buyers look for, so used ones sell fast. The Quick Haul Long is newer and has less history. On either, a dealer service book and the original charger are worth real money on the day you sell.' },
    ],
    body: (h) => `<h2>What ${ecart(h, 'tern-gsd-s10', 'tern-quick-haul-long-d9')} buys, line by line</h2>
${h.table(['', 'GSD S10', 'Quick Haul Long D9'], [['Rack limit', '100 kg', '90 kg'], ['Bike, rider and load', '210 kg', '190 kg'], ['Front suspension', 'yes', 'no'], ['Second battery', 'possible', 'no'], ['At 20 Wh a mile', `${milles(h, 'tern-gsd-s10', 20)} miles`, `${milles(h, 'tern-quick-haul-long-d9', 20)} miles`]], 'Figures from Tern\'s UK pages; the last line is our estimate for a loaded bike.', ['l', 'l', 'l'])}
<h2>Do the sum with the seats</h2>
<p>Two child seats, a rail, footrests, a rain shelter and panniers can reach a thousand pounds on either bike. With the cheaper one, that still leaves you well under the price of a bare GSD. Put it all in the hire: accessories bought with the bike save the same tax.</p>
<h2>Borrow before you buy</h2>
<p>Several councils and shops lend or rent cargo bikes by the week. A week with two children and a Saturday shop tells you more than this page. If neither Tern feels right, see ${h.a('tern-gsd-s10-vs-benno-boost-evo-6', 'GSD or Benno Boost')} and all the ${h.a('cargo-bike', 'cargo bikes')}. Other models of the brand: ${h.a('tern-electric-bikes', 'Tern')}.</p>`,
  }),
  duel('urban-arrow-family-vs-tern-gsd-s10', 'urban-arrow-family', 'tern-gsd-s10', 232, 'cargo-bike', {
    nav: 'Urban Arrow or Tern GSD', card: 'Children in front, or children behind.',
    title: 'Urban Arrow vs Tern GSD UK: Box Bike or Longtail in 2026?',
    description: 'Urban Arrow Family or Tern GSD S10 in the UK: box bike against longtail for carrying children, compared on size, weight, load, motor and Cycle to Work cost.',
    h1: 'Urban Arrow or Tern GSD: children in front or behind?',
    pour: ['if the children are small, you want to see them, and you have a place on the ground floor.', 'if the bike must go through a hallway, up on its tail, or be ridden alone half the time.'],
    intro: 'is less a choice between two bikes than between two ways of carrying children: in a box before you, or on a rack behind you.',
    resume: (h) => `These two are the references of their kind, and few families regret either; they regret the wrong kind. In the Urban Arrow the children sit in a foam box in front of you, strapped in, under a rain cover. You see them, you talk, they can fall asleep. On the Tern GSD they sit behind you on the rack, on seats or a bench, closer to the weather and to each other's elbows. The box bike is 2.74 m long and ${velo('urban-arrow-family').weightKg} kg; the Tern is about as long as an ordinary bike, weighs ${h.num(velo('tern-gsd-s10').weightKg!, 0)} kg and stands on its tail in a corner. Both motors give 85 Nm. The box bike may weigh 250 kg loaded, the Tern 210. On the Tern, half the time, when you ride alone, you are on something like a normal bike; on the Urban Arrow, you always push the box. The Tern is ${p(h, 'tern-gsd-s10')} on the maker's UK site. For the Urban Arrow we have ${p(h, 'urban-arrow-family')}, so ask for a current quote.`,
    faqs: [
      { q: 'From what age can a child ride?', a: 'In a box bike, makers sell baby seats and adapters, and many families start in the first months, on smooth roads and with advice from a health professional. On a longtail, a rear seat suits a child who sits up well alone, usually from nine months to a year. Follow the limits of the seat.' },
      { q: 'Which is better with three children?', a: 'The Urban Arrow takes two on the bench and a third facing them, within its weight limit. On the GSD, two on the rack is the usual limit, with a third in a front seat only on some set-ups. With three, try the box bike first, and weigh everyone before you decide.' },
      { q: 'Which is harder to ride?', a: 'The box bike, for the first hour: the front wheel is two metres ahead and the steering goes through a rod. Then it becomes natural. The GSD rides like an ordinary bike from the start, but the children move behind you, and you feel it at low speed. Try both loaded.' },
    ],
    body: (h) => `<h2>Measure these three things first</h2>
<ol><li>The way from the street to the place where the bike sleeps: doors, steps, the turn behind the door.</li><li>The space on the floor: nearly three metres for the box bike, less than one for a GSD on its tail.</li><li>The children in two years' time, with coats, bags and helmets.</li></ol>
<p>If the first line fails for the box bike, the choice is made, whatever your heart says.</p>
<h2>Rain, cold and quarrels</h2>
<p>A rain cover turns the box into a small tent: warm, dry, and a place for a nap. On a longtail, a shelter exists as an accessory, and it catches the wind. On the other hand, two children side by side in a box share everything, including their arguments, and by seven or eight most would rather sit behind you and look out.</p>
<h2>When the children have grown</h2>
<p>A longtail goes on being useful, for shopping, for a teenager, for yourself. A box bike without children is a fine delivery van and a poor bicycle. Many families sell it at that point, and the demand for used ones is good. Both have their page: ${h.a('urban-arrow-family', 'Urban Arrow Family')}, ${h.a('tern-gsd-s10', 'Tern GSD S10')}. If the box wins, compare it with the ${h.a('urban-arrow-family-vs-gazelle-makki-load', 'Gazelle Makki Load')}.</p>`,
  }),
  duel('riese-muller-carrie-vs-urban-arrow-family', 'riese-mueller-carrie', 'urban-arrow-family', 234, 'cargo-bike', {
    nav: 'R&M Carrie or Urban Arrow', card: 'A short box bike against the long classic.',
    title: 'Riese & Müller Carrie vs Urban Arrow UK: Short or Long Box',
    description: 'Riese & Müller Carrie or Urban Arrow Family in the UK: the compact two-metre box bike against the classic one, on length, load, motor and cost after tax.',
    h1: 'Riese & Müller Carrie or Urban Arrow Family?',
    pour: ['if two metres is all the room you have, and you carry one child and bags.', 'if you carry two or three children every day and have the space.'],
    intro: 'puts a compact box bike next to the reference. The Carrie is about two metres long, the Urban Arrow 2.74 m: that decides most of it.',
    resume: (h) => `Most box bikes are chosen with a tape measure. The Riese & Müller Carrie is about two metres long, the length of an ordinary bike, with a low loading area and a box that folds flat when it is empty. The Urban Arrow Family is 2.74 m, with a fixed foam box. The short one parks where a bicycle parks; the long one carries a family. London Green Cycles quotes the Carrie from ${p(h, 'riese-mueller-carrie')}, to order; for the Urban Arrow we have only ${p(h, 'urban-arrow-family')}. The Carrie has a Bosch Performance Line motor with 75 Nm, a 545 Wh battery and a 5-speed hub, and its loading area is rated for 80 kg. The Urban Arrow uses the stronger Cargo Line, 85 Nm, and a hub you can shift while stopped, for a total weight of up to 250 kg. One detail matters before you sign: the Carrie shown here is the first generation. Riese & Müller now sells the Carrie2, from £5,959.`,
    faqs: [
      { q: 'Carrie or Carrie2?', a: 'The Carrie2 is the current model, on the maker\'s UK site from £5,959. The first Carrie is what some dealers still offer to order. If the difference in price is small, take the newer one for its longer supply of parts. If the dealer makes a real effort, the first one is the same idea.' },
      { q: 'How many children fit in a Carrie?', a: 'One comfortably, two small ones with the right seats, within the 80 kg of the loading area. It was designed to be short, and the room is what was given up. With two children over five, or a third on the way, you would be looking for a longer bike within a year.' },
      { q: 'Can I try one near me?', a: 'Riese & Müller sells through dealers listed on its site, and a few keep a Carrie for tests. Urban Arrow has its own dealer finder. Call before you travel: cargo bikes are often out on loan, and you want to try it with your own child and not with a sandbag.' },
    ],
    body: (h) => `<h2>Two metres, or two metres seventy-four</h2>
<p>Chalk both lengths on your drive or in your hall. Seventy centimetres is the difference between a bike that stays inside the gate and one that sticks out on the pavement. It is also the difference between getting round a chicane on a cycle path and having to lift the back wheel.</p>
<h2>What the folding box changes</h2>
<p>The Carrie's box folds down, so that the bike becomes slim again for the ride home. It is the right answer if you take a child to nursery and then go on to the office. The Urban Arrow's box is always there, rigid and protective, with a bench that lifts to make room for shopping. Parents who carry a crate more often than a child prefer the first; parents of twins do not hesitate over the second.</p>
<h2>Both are costly to insure and to lose</h2>
<p>At over five thousand pounds, check that your home insurance covers a bike of that price away from home. Most do not. The ${h.a('electric-bike-insurance', 'insurance page')} explains what to look for. Sheet: ${h.a('urban-arrow-family', 'Urban Arrow Family')}. Other bikes of the German brand: ${h.a('riese-muller-electric-bikes', 'Riese & Müller')}. A box bike at a price printed by its maker: ${h.a('gazelle-makki-load', 'Gazelle Makki Load')}.</p>`,
  }),
  duel('specialized-vado-3-vs-turbo-tero-4', 'specialized-turbo-vado-3', 'specialized-turbo-tero-4-eq', 242, 'electric-hybrid-bike', {
    nav: 'Specialized Vado 3 or Tero 4.0', card: 'Road commuter or all-rounder, same shop.',
    title: 'Specialized Vado 3 vs Tero 4.0 UK: Which Turbo to Commute?',
    description: 'Specialized Turbo Vado 3 or Turbo Tero 4.0 EQ in the UK: two equipped e-bikes from the same shop compared on price, battery, motor, weight and cost after tax.',
    h1: 'Specialized Vado 3 or Tero 4.0: which one to ride to work?',
    pour: ['if your commute is long, hilly and all on tarmac.', 'if part of the way is a towpath or a track, or if £600 matters.'],
    intro: 'is the question people ask in the same shop, in front of two equipped bikes. One is made for roads, the other for roads that end.',
    resume: (h) => `Both come ready for work, with rack, mudguards and lights, and the same dealer looks after them. The Tero 4.0 EQ, ${p(h, 'specialized-turbo-tero-4-eq')}, is the older design: a hardtail with wide tyres and a suspension fork that does not mind mud, a 710 Wh battery and 70 Nm. The Vado 3, ${p(h, 'specialized-turbo-vado-3')}, belongs to the newer generation, with the 105 Nm motor of the brand's mountain bike and 840 Wh. For ${ecart(h, 'specialized-turbo-vado-3', 'specialized-turbo-tero-4-eq')} more, you get half as much push again and a sixth more battery, on a bike three kilos heavier. On a flat road you would not tell the motors apart after a week. On a long hill with panniers, you would. The Tero prints its rated power, 250 W, on the product page, and the Vado only a peak: not a fault, but a question to ask. If the shop has both, ride the hill, then the towpath, and the answer comes by itself.`,
    faqs: [
      { q: 'Is the Tero just a mountain bike with a rack?', a: 'It is close to one: wide tyres, a fork with some travel, a frame that can take a track. The EQ version adds the rack, mudguards and lights that make it a commuter. It rolls a little slower on tarmac than the Vado, which nobody minds at 15.5 mph with a motor.' },
      { q: 'Are both sold with a low frame?', a: 'Yes. Specialized lists a step-through Tero 4.0 EQ at the same price as the high frame, and the Vado 3 in a step-through version too, the one in our photo. The low frame makes it easier to get on with a child seat or a full rack. The figures barely change.' },
      { q: 'Should I wait for an offer?', a: 'Specialized often cuts the price of one model or another on its UK site. If you are not in a hurry, look again in January and at the end of the summer. With Cycle to Work, check that your provider accepts a sale price, and that your size is left before you order the voucher.' },
    ],
    body: (h) => `<h2>What the bigger battery is worth to you</h2>
${h.table(['Use', 'Vado 3', 'Tero 4.0 EQ'], [['Gentle, 10 Wh a mile', `${milles(h, 'specialized-turbo-vado-3', 10)} miles`, `${milles(h, 'specialized-turbo-tero-4-eq', 10)} miles`], ['Ordinary, 15 Wh a mile', `${milles(h, 'specialized-turbo-vado-3', 15)} miles`, `${milles(h, 'specialized-turbo-tero-4-eq', 15)} miles`], ['Hills and full help, 22 Wh', `${milles(h, 'specialized-turbo-vado-3', 22)} miles`, `${milles(h, 'specialized-turbo-tero-4-eq', 22)} miles`]], 'Our estimate from the battery size, the same use for both.', ['l', 'r', 'r'])}
<p>For five miles each way, both last a working week, and the difference is one charge a month. For twelve miles each way with hills, the Vado saves you from plugging in every evening.</p>
<h2>Weight, honestly</h2>
<p>25.6 and 28.6 kg are weights for a lift, a ramp or a ground-floor shed. If there are stairs, neither will do, and the ${h.a('lightweight-electric-bike', 'lighter e-bikes')} are a better use of the money.</p>
<h2>And outside Specialized?</h2>
<p>The Tero has a direct rival online in the ${h.a('specialized-turbo-tero-vs-canyon-pathlite-on', 'Canyon Pathlite:ON')}. The rest of the brand is on the ${h.a('specialized-electric-bikes', 'Specialized page')}. Sheets: ${h.a('specialized-turbo-vado-3', 'Turbo Vado 3')} and ${h.a('specialized-turbo-tero-4-eq', 'Turbo Tero 4.0 EQ')}.</p>`,
  }),
  duel('kalkhoff-image-3-vs-tenways-ago-t', 'kalkhoff-image-3-advance', 'tenways-ago-t', 272, 'electric-hybrid-bike', {
    nav: 'Kalkhoff Image 3 or Tenways AGO T', card: 'Low frames: Bosch and gears, or belt and no oil.',
    title: 'Kalkhoff vs Tenways UK: Image 3 or AGO T Step-Through?',
    description: 'Kalkhoff Image 3 Advance or Tenways AGO T in the UK: two low-frame e-bikes with mid motors compared on price, drive, weight and load, and cost after tax.',
    h1: 'Kalkhoff Image 3 or Tenways AGO T: gears or belt?',
    pour: ['if you have hills, or want a motor any Bosch dealer can service.', 'if your town is flat and you want a drive you never have to oil.'],
    intro: 'compares two heavy, comfortable e-bikes with a low frame. The Kalkhoff has Bosch power and a chain; the Tenways a belt and gears without steps.',
    resume: (h) => `Both are easy to get on, upright, and made to be ridden in ordinary clothes. Both weigh close to 30 kg and are rated for 150 kg in all, so neither wins on lightness or on load. The Kalkhoff Image 3 Advance, ${p(h, 'kalkhoff-image-3-advance')}, has Bosch's Performance Line motor with 75 Nm, a 540 Wh battery and Shimano Cues gears on a chain. The Tenways AGO T, ${p(h, 'tenways-ago-t')}, has a motor made with Bafang, 504 Wh and a belt driving an Enviolo hub, in which you turn the grip and the gear slides. It is the easiest drive there is, and it needs no oil. Its weak side is climbing: the testers of ebiketips found it short of peak power on steep roads, partly because the hub absorbs some. So the hill decides again. The Kalkhoff also has the advantage of a network, since any Bosch dealer can read its motor. The Tenways saves ${ecart(h, 'kalkhoff-image-3-advance', 'tenways-ago-t')}.`,
    faqs: [
      { q: 'Is a belt really maintenance-free?', a: 'Almost. It needs no oil, does not rust and can last several times longer than a chain. The hub has to be adjusted now and then, and taking out the rear wheel after a puncture is a longer job than on an ordinary bike. Fit puncture-resistant tyres and you may never have to.' },
      { q: 'Where is Kalkhoff sold in Britain?', a: 'Kalkhoff has a UK site with prices in pounds, and sells through dealers, fewer than Trek or Specialized. Find yours before you decide: a bike of nearly 29 kg is not one you send back in a box. Ask too whether the first service is included in the price.' },
      { q: 'Are both fine for a heavier rider?', a: 'Both makers give 150 kg for the bike, the rider and the luggage together. Take off the weight of the bike and about 120 kg is left for you and your bags. If you need more, the Canyon Pathlite:ON is rated for 190 kg in all, and cargo bikes go higher still.' },
    ],
    body: (h) => `<h2>Two ways of changing gear</h2>
<p>With the Kalkhoff you press a lever, the chain moves and you hear it. It is precise and light, and it must be done while you pedal. With the Tenways you turn the grip, even at a standstill, and nothing clicks. People who have not ridden for twenty years usually prefer the second after five minutes. People who ride a lot usually want to know which gear they are in.</p>
<h2>What thirty kilos means</h2>
<p>You will not carry either up a step without effort. Use the walk assist, a button that pushes the bike along at up to 3.7 mph, which the law allows. If the bike must go over steps every day, look at the ${h.a('lightweight-electric-bike', 'lighter ones')} before you fall for a saddle.</p>
<h2>Close relatives</h2>
<p>The Kalkhoff's nearest rival has the same Bosch motor: ${h.a('trek-verve-plus-3-vs-kalkhoff-image-3', 'Trek Verve+ 3 or Kalkhoff Image 3')}. The Tenways competes first with its own sister: ${h.a('tenways-ago-t-vs-ago-air', 'AGO T or AGO Air')}. All the bikes you can step through are on the ${h.a('step-through-electric-bike', 'step-through page')}.</p>`,
  }),
  duel('uto-pro20-vs-heybike-helio-f', 'uto-pro20', 'heybike-helio-f', 202, 'folding-electric-bike', {
    nav: 'UTO PRO20 or Heybike Helio F', card: 'Same battery, almost half the price.',
    title: 'UTO PRO20 vs Heybike Helio F UK: Two Folding E-Bikes',
    description: 'UTO PRO20 or Heybike Helio F in the UK: two 20-inch folding e-bikes with the same battery size compared on price, weight, drive and Cycle to Work cost.',
    h1: 'UTO PRO20 or Heybike Helio F: which folding e-bike?',
    pour: ['if you want a belt, a dealer you can visit and parts you can order in Britain.', 'if you carry the bike a lot and the budget comes first.'],
    intro: 'looks one-sided on paper: the Heybike is lighter and costs far less, for a battery of the same size. The rest is about what happens afterwards.',
    resume: (h) => `If you only read the table, the Heybike Helio F wins. It is ${p(h, 'heybike-helio-f')} in the decorated edition, £1,499 in the plain one, against ${p(h, 'uto-pro20')} for the UTO PRO20. It weighs 18 kg against 21, has eight gears where the UTO has two, and carries the same energy, about 355 Wh. So why would anyone buy the UTO? For three things a table does not hold. The drive: a belt and a hub that shifts by itself, with nothing to oil or adjust. The finish: a battery that is also the seatpost, which you pull out in one movement. And the network: UTO, formerly Eovolt, is sold and repaired by British shops, with a UK site for spare parts, while Heybike sells mainly by post. A folding bike is handled, dropped and crammed into boots; the day a hinge or a lever gives way, somebody near you must have the part. If you have a workshop that accepts the Heybike, the price is hard to argue with.`,
    faqs: [
      { q: 'Are the range claims comparable?', a: 'No. Heybike announces up to 75 miles and UTO about 43, with batteries that differ by 2%. They cannot both be measured alike. Expect much the same from either: some 23 miles at 15 Wh a mile, more if you help the motor, less on hills or in the cold.' },
      { q: 'Is the Heybike legal in the UK?', a: 'The version sold here has a 250 W motor and help to 15.5 mph. Versions for the United States have a throttle and go faster, and they turn up on marketplaces. Buy from the UK site or a British shop, and read the plate on the frame when the bike arrives.' },
      { q: 'Which folds smaller?', a: 'Neither maker\'s page we read gives a folded size we could compare fairly, so we will not name one. Both fold in half with 20-inch wheels, and make a wide package. Take the measurements of your boot or luggage rack to the shop. For the smallest fold, look at a Brompton.' },
    ],
    body: (h) => `<h2>Three kilos, up a footbridge</h2>
<p>The difference in weight is real. Eighteen kilos can be carried up a station footbridge with one pause; twenty-one ask for two. If you do it twice a day, that is the strongest argument of this page, and it is for the Heybike. If the bike only goes from the car boot to the towpath, forget it.</p>
<h2>What the price difference could pay for</h2>
<p>With ${ecart(h, 'uto-pro20', 'heybike-helio-f')} in hand, you could buy a spare battery, a good lock, a bag and several years of servicing, if you find the workshop. Ask two near you, before ordering, whether they work on the brand. If both say no, the UTO begins to look cheaper.</p>
<h2>On a train</h2>
<p>Operators accept folded bikes widely, but several have rules of their own for bikes with a lithium battery. Read the policy of your line. The third candidate is in ${h.a('brompton-electric-g-line-vs-uto-pro20', 'Brompton G Line or UTO PRO20')}, and the three are side by side on the ${h.a('folding-electric-bike', 'folding e-bike page')}. Sheet: ${h.a('uto-pro20', 'UTO PRO20')}.</p>`,
  }),
  duel('moustache-game-160-7-vs-specialized-levo-4', 'moustache-game-160-7', 'specialized-turbo-levo-4', 300, 'electric-mountain-bike', {
    nav: 'Moustache Game or Turbo Levo 4', card: 'Full-power trail e-bikes: Bosch or Specialized motor.',
    title: 'Moustache Game 160.7 vs Specialized Turbo Levo 4 UK eMTB',
    description: 'Moustache Game 160.7 or Specialized Turbo Levo 4 Alloy in the UK: two full-suspension electric mountain bikes compared on price, battery, motor and weight.',
    h1: 'Moustache Game 160.7 or Turbo Levo 4: which eMTB?',
    pour: ['if you want a Bosch motor, an XT drivetrain and more travel for rough descents.', 'if long days matter more: it has the larger battery, at a lower list price.'],
    intro: 'compares two full-suspension electric mountain bikes with strong motors. The Specialized has the bigger battery and the lower price, the Moustache the better parts.',
    resume: (h) => `At around five thousand pounds, an electric mountain bike is a compromise, and these two make it in different places. The Specialized Turbo Levo 4 in its Alloy version, ${p(h, 'specialized-turbo-levo-4')} at list price, puts the money into the frame and the energy: 840 Wh, 105 Nm, 150 mm of travel at the rear, mixed wheels, and fairly simple components. The Moustache Game 160.7, ${p(h, 'moustache-game-160-7')}, puts it into the equipment: Bosch's Performance Line CX with up to 120 Nm, Shimano XT gears and four-piston brakes, more travel, but 600 Wh as standard, or 750 for £200 more. It weighs 24.2 kg; Specialized does not give a weight on the page we read. Out on the hill, the battery decides how many climbs you get, and the brakes and suspension how well you come down. Riders who go out for half a day in steep country will like the French bike; those who count the miles, the American one. Both motors are sold under the 250 W rating that keeps them bicycles in law.`,
    faqs: [
      { q: 'Can either go on Cycle to Work?', a: 'The scheme covers any legal cycle, but at least half of the use should be journeys to work. For a bike made for trail centres, that is hard to claim honestly. Some employers refuse mountain bikes outright. Ask before you choose, and read the rules rather than the advert.' },
      { q: 'Which motor is easier to service?', a: 'Bosch, by the number of workshops that can read it. Specialized\'s motor is its own, and goes through Specialized dealers, who are also numerous. What counts is the delay in May, when everyone breaks something: ask each shop how long a motor replacement took last spring.' },
      { q: 'Are the list prices what people pay?', a: 'Not always. On the day we read the site, Specialized was offering the Levo 4 Alloy at £4,079. Mountain bikes are often discounted at the end of the season. We compare list prices with list prices; when you are ready, compare two quotes of the same day, with your size in stock.' },
    ],
    body: (h) => `<h2>Climbs per charge</h2>
<p>Off road, miles mean little. As an order of size, lifting 110 kg of rider and bike up 1,000 feet takes about 90 Wh of work, and the motor gives most of it. Count 130 to 160 Wh from the battery for each thousand feet, losses and trail included. With 600 Wh, that is around four such climbs; with 840, nearly six. Our own estimate, the same for both, and rough: mud and cold take their share.</p>
<h2>Suspension you can set up</h2>
<p>More travel is not better if it is badly adjusted. Whichever you take, have the shop set the fork and the shock to your weight, and note the pressures. An hour of that changes the bike more than a better model would.</p>
<h2>Where you may ride them</h2>
<p>A legal e-bike may go wherever a bicycle may: in England and Wales, bridleways and byways, not footpaths; in Scotland, wider access rights apply if you ride responsibly. A bike with the limiter removed may go nowhere but private land. The ${h.a('electric-bike-laws-uk', 'legal check')} has the details, and the ${h.a('electric-mountain-bike', 'mountain page')} the other models. Sheet: ${h.a('specialized-turbo-levo-4', 'Turbo Levo 4')}. Range of the French maker: ${h.a('moustache-electric-bikes', 'Moustache')}.</p>`,
  }),
  duel('cube-trike-family-vs-chike-e-kids', 'cube-trike-family-hybrid', 'chike-e-kids', 310, 'electric-tricycle', {
    nav: 'Cube Trike Family or Chike e-kids', card: 'Two family tricycles that lean: box behind or in front.',
    title: 'Cube Trike Family Hybrid vs Chike e-kids UK: Family Trikes',
    description: 'Cube Trike Family Hybrid or Chike e-kids in the UK: two leaning electric tricycles for children compared on price, weight, battery, load and cost after tax.',
    h1: 'Cube Trike Family or Chike e-kids: which family trike?',
    pour: ['if you have a drive or a garage, hills, and want the stronger motor.', 'if the trike must pass a narrow door and you want to see the children.'],
    intro: 'compares two electric tricycles that lean into corners and stay up when you stop. One carries the children behind you, the other in front.',
    resume: (h) => `A third wheel removes the moment parents fear most, stopping with two children on board. Both of these also lean in corners, which ordinary tricycles do not, and both ride more like a bike than they look. The Cube Trike Family Hybrid 750 has its two wheels and its cabin at the back. It is a heavy machine, 75 kg, with Bosch's Cargo Line motor, 85 Nm and 750 Wh, listed at ${p(h, 'cube-trike-family-hybrid')} on Cube's UK site. The Chike e-kids is the opposite: two small wheels in front, the cabin between them, 73 cm wide, half the weight at 38 kg, a Shimano motor and a 418 Wh battery in the version sold by Leftfield Bikes at ${p(h, 'chike-e-kids')}. The Chike goes through a front door and lets you watch the children. The Cube pulls harder, goes further and protects them like a small carriage, but it needs a parking space. Both cost as much as a used car, and replace one on the school run.`,
    faqs: [
      { q: 'Is an electric tricycle legal without a licence?', a: 'Yes, if it keeps to the same limits as an e-bike: pedals, a motor rated at 250 W at most, help that stops at 15.5 mph, and a rider of 14 or over. The rules speak of pedal cycles, which can have three wheels. Cycle lanes are open to it, when they are wide enough.' },
      { q: 'Do they tip over?', a: 'They lean, so the rider balances them in corners as on a bike, and both can be held upright when parked or at walking pace. The first rides feel odd, above all to experienced cyclists. Practise alone in an empty car park, then with bags, and only then with the children.' },
      { q: 'Are there trikes for adults without a box?', a: 'Yes, British makers and shops such as Jorvik, Mission or Pashley sell electric tricycles for shopping or for people who have trouble with balance. We have no free photo of their current models, so they are not in this list. A specialist shop can lend you one to try.' },
    ],
    body: (h) => `<h2>Width and weight at home</h2>
<p>Seventy-three centimetres is the figure the Chike was designed around: it is narrower than most British front doors, though not than all the corridors behind them. The Cube is wider and weighs as much as an adult. Nobody lifts it over a step. Ask for its width, measure your gate, and think of the winter evening when you bring it in with both hands full.</p>
<h2>Battery for a day of school runs</h2>
${h.table(['', 'Cube Trike', 'Chike e-kids'], [['Battery', '750 Wh', '418 Wh (630 Wh on another version)'], ['At 25 Wh a mile, loaded', `${milles(h, 'cube-trike-family-hybrid', 25)} miles`, `${milles(h, 'chike-e-kids', 25)} miles`]], 'Our estimate for a loaded tricycle; neither maker\'s page gave us a range.', ['l', 'r', 'r'])}
<h2>The price on the day</h2>
<p>Cube's list price is high and dealers know it: on 13 December 2026, Balfes Bikes was offering the same trike at £4,999. An offer is not a list price, and we do not compare the two, but it is a good reason to telephone. The other three-wheelers are on the ${h.a('electric-tricycle', 'tricycle page')}, the two-wheelers with a box on the ${h.a('cargo-bike', 'cargo page')}.</p>`,
  }),
  duel('canyon-pathlite-on-vs-kalkhoff-entice-3', 'canyon-pathlite-on-7-suv', 'kalkhoff-entice-3', 244, 'electric-hybrid-bike', {
    nav: 'Canyon Pathlite:ON or Kalkhoff Entice', card: 'Equipped all-terrain bikes with the Bosch CX motor.',
    title: 'Canyon Pathlite ON vs Kalkhoff Entice 3 UK: SUV E-Bikes',
    description: 'Canyon Pathlite:ON 7 SUV or Kalkhoff Entice 3 Season in the UK: two equipped all-terrain e-bikes with a Bosch CX motor compared on price, load and weight.',
    h1: 'Canyon Pathlite:ON 7 or Kalkhoff Entice 3 Season?',
    pour: ['if you are a heavy rider or tour with luggage, and can finish the assembly yourself.', 'if you would rather buy from a dealer who hands the bike over ready to ride.'],
    intro: 'compares two big-tyred, fully equipped e-bikes with the same Bosch motor, £100 apart. What separates them is the load, and the way they are sold.',
    resume: (h) => `They answer the same wish: one bike for work, the canal and the holidays. Both have Bosch's Performance Line CX motor, suspension, wide tyres, a rack, mudguards and lights, and both weigh about 27 to 28 kg. The Canyon Pathlite:ON 7 SUV is ${p(h, 'canyon-pathlite-on-7-suv')} with 600 Wh, the Kalkhoff Entice 3 Season ${p(h, 'kalkhoff-entice-3')} with 540 Wh. The torque looks different, 85 against 120 Nm, but Canyon says that Bosch's free update brings its bike to 120 too, so we give no winner there. The real gap is the permitted weight: 190 kg in all for the Canyon, 150 for the Kalkhoff. For a rider of 100 kg with camping gear, that settles it. The rest depends on how you buy. Canyon sends a box and a set of instructions; Kalkhoff goes through dealers, who adjust the bike and see you again. If you have never tightened a handlebar with a torque wrench, £100 for that is cheap.`,
    faqs: [
      { q: 'Does the 120 Nm update wear out the bike?', a: 'More torque means more load on the chain and cassette, so they may need replacing sooner. Bosch reserves the update for compatible bikes, which is why some hubs are excluded. If your rides are mostly flat, you can leave it off. It does not change the rated power, so the bike stays legal.' },
      { q: 'Can Canyon bikes be serviced in a local shop?', a: 'Yes, for brakes, gears and wheels, and any Bosch dealer can read the motor. Some shops are less keen on bikes bought online, so ask one before you order. For a warranty claim, you deal with Canyon directly, which may mean packing the bike and sending it back.' },
      { q: 'Is there a low frame?', a: 'Canyon offers the Pathlite:ON SUV with a low frame, the one in our photo. Kalkhoff sells the Entice 3 in several shapes, including a lower one. Choose by how you get on with a loaded rack or a child seat behind you, and check that the price is the same in your size.' },
    ],
    body: (h) => `<h2>Forty kilos of margin</h2>
<p>The permitted total covers the bike, the rider, the clothes, the bags and the child. Take off the 28 kg of the bike and the Canyon leaves 162 kg, the Kalkhoff about 123. For most people both are ample. Over about 95 kg, with a child seat or touring bags, only the first leaves a margin, and the margin is also what spares the spokes and the brakes.</p>
<h2>What buying online really involves</h2>
<p>The bike comes in a large box, mostly assembled. You fit the handlebars, the front wheel and the pedals, and check every bolt. It takes an hour and a torque wrench. If the size is wrong, you repack it and send it back within the period the shop allows. People who enjoy that save money; others pay a local workshop to do it, and the gap closes.</p>
<h2>Same use, other makes</h2>
<p>The Canyon's other natural rival is the ${h.a('specialized-turbo-tero-vs-canyon-pathlite-on', 'Specialized Turbo Tero 4.0 EQ')}. In a lower, calmer shape, Kalkhoff also makes the ${h.a('trek-verve-plus-3-vs-kalkhoff-image-3', 'Image 3')}. Everything of this type is on the ${h.a('electric-hybrid-bike', 'hybrid page')}, and those with the largest batteries on the ${h.a('long-range-electric-bike', 'long-range page')}.</p>`,
  }),
  duel('tenways-cgo600-pro-vs-heybike-ec-compact', 'tenways-cgo600-pro', 'heybike-ec-compact-city', 262, 'cheap-electric-bike', {
    nav: 'Tenways CGO600 or Heybike EC Compact', card: 'Two e-bikes for about £1,600: light, or easy to step on.',
    title: 'Tenways CGO600 Pro vs Heybike EC Compact UK: £1,600 Pick',
    description: 'Tenways CGO600 Pro or Heybike EC Compact City in the UK: two affordable e-bikes around £1,600 compared on weight, battery, gears and cost after the tax saving.',
    h1: 'Tenways CGO600 Pro or Heybike EC Compact City?',
    pour: ['if you carry the bike upstairs, ride on the flat and like a sporty position.', 'if you want a low frame, small wheels, gears and a rack for the shopping.'],
    intro: 'is a choice between two opposite ideas of a cheap e-bike: a light one with nothing on it, or a small, low one that does everything.',
    resume: (h) => `At around £1,600 at list price, you can have light or practical, not both. The Tenways CGO600 Pro, ${p(h, 'tenways-cgo600-pro')}, is the light one: 18 kg with mudguards, one gear, a belt, 360 Wh, and a position that leans forward. The Heybike EC Compact City, ${p(h, 'heybike-ec-compact-city')}, is the practical one: 20-inch wheels, a frame you step through, a hub with three gears that change by themselves and 468 Wh, for 24 kg according to the maker's figure for a sister version. Six kilos is a great deal on a staircase and nothing in a garage. Both were on offer on 13 December 2026, at £1,199 and £1,299, which keeps the same £100 between them. Neither is a bike for long hills: both have a motor in a wheel, the Heybike in the front one, which can slip on a wet cobbled slope. For a flat commute and a third floor, the Tenways. For errands from a ground floor, the Heybike.`,
    faqs: [
      { q: 'Is a front motor a problem?', a: 'On dry roads, no. It pulls you along quietly, and leaves the rear wheel for the gears. On loose gravel, wet leaves or a steep wet climb, the front wheel has less grip and may spin for a moment. Ride gently in those places, and keep some weight on the handlebars.' },
      { q: 'Can one size fit the whole family?', a: 'The EC Compact, with its low frame and small wheels, adjusts to riders of very different heights, which makes it easy to share. The CGO600 Pro comes in sizes, for one rider. If two people will use the bike, that alone may decide, before any figure on this page.' },
      { q: 'Which is easier to get repaired?', a: 'Tenways has dealers in Britain. Heybike sells mainly from its website, with parts by post. Tyres, brakes and cables are standard on both. Ask a workshop near you whether it will touch the electrics, and keep the box for the first month in case the bike has to go back.' },
    ],
    body: (h) => `<h2>The staircase rule</h2>
<p>Put 24 kg in a suitcase and take it up to your flat. If you put it down halfway, you have your answer, because you would do it twice a day. The Tenways at 18 kg is one of the few e-bikes in this list that one person can carry without dreading it. The others are on the ${h.a('lightweight-electric-bike', 'lightweight page')}.</p>
<h2>What this money does not buy</h2>
<p>A motor at the pedals, good lights, strong hydraulic brakes on every model, a large battery. If your route is hilly or long, a better plan may be a dearer bike through the tax saving: someone on ${h.gbp(32000)} who can spend ${h.gbp(1600)} after tax can choose a bike of about ${h.gbp(h.M.prixMax(1600, { salaire: 32000 }))}. See the ${h.a('cycle-to-work-calculator', 'calculator')}.</p>
<h2>Check before paying</h2>
<p>Both are sold in the UK with a 250 W motor and help to 15.5 mph. On a marketplace, a Heybike of another country may have a throttle and a higher speed, and would be a moped in law. The ${h.a('cheap-electric-bike', 'cheaper e-bikes page')} lists the five checks. Sheet: ${h.a('tenways-cgo600-pro', 'Tenways CGO600 Pro')}.</p>`,
  }),
];

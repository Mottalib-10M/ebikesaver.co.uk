import { defineGuide } from '../../lib/guide-types';
import { EX, tableTrajets } from '../../lib/blocs';
import { WH_MILE } from '../../lib/velos';

export default defineGuide({
  id: 'e-bike-vs-car',
  group: 'costs',
  order: 10,
  outil: { mode: 'trajet' },
  related: ['cycle-to-work-calculator', 'e-bike-charging-cost', 'electric-bike-battery', 'best-electric-bike'],
  sources: ['carburant', 'ofgem', 'taux', 'conges'],
  en: {
    slug: 'e-bike-vs-car',
    nav: 'E-bike against the car',
    card: 'Fuel and parking against a few pounds of electricity: what you save a year and when the bike pays back.',
    title: 'E-Bike vs Car Commute UK 2026: Yearly Saving and Payback',
    description: 'E-bike against the car for your commute: fuel at this week\'s UK pump price, parking, electricity at the price cap, and the months the bike takes to pay back.',
    h1: 'E-bike against the car: what your commute costs',
    intro: () => `E-bike or car for the commute? Type the distance to work, the days you would ride and your car's fuel economy. The calculator uses this week's average pump price and the energy price cap.`,
    resume: (h) => {
      const r = h.M.trajet({ distance: EX(h).distance, jours: EX(h).jours, mpg: EX(h).mpg, pLitre: h.P.carburant.essence, parking: 0, whMile: WH_MILE });
      const net = h.M.c2w({ prix: EX(h).prix, salaire: EX(h).salaire }).net;
      return `A car's fuel is the cost you notice; an e-bike's electricity is almost invisible. With petrol at ${h.P.carburant.essence}p a litre, the UK average for the week of ${h.P.carburant.semaine}, a car doing ${EX(h).mpg} miles per gallon spends about ${h.num(h.M.penceMileVoiture(h.P.carburant.essence, EX(h).mpg), 1)}p a mile on fuel. An e-bike using ${h.num(WH_MILE, 1)} Wh a mile, the median that the makers' own range claims imply, spends ${h.num(WH_MILE / 1000 * h.P.energie.elec, 2)}p at the price cap of ${h.p(h.P.energie.elec)} a kWh. For a commute of ${EX(h).distance} miles each way, ${EX(h).jours} days a week, that is ${h.gbp(r.voiture)} of fuel a year against ${h.gbp(r.velo)} of electricity: ${h.gbp(r.economie)} saved before parking. A ${h.gbp(EX(h).prix)} e-bike costing ${h.gbp(net)} through Cycle to Work pays for itself in about ${Math.ceil(net / (r.economie / 12))} months on fuel alone. Parking, a second car you can sell or a season ticket you drop change the picture far more than the fuel.`;
    },
    faqs: (h) => [
      { q: 'Is HMRC\'s 55p a mile the cost of driving?', a: `It is the rate an employer can pay tax-free for business miles in your own car, meant to cover fuel and wear. Your fuel alone is usually far less. For bikes the same table gives ${h.P.amap.velo}p a mile for business journeys.` },
      { q: 'What about rain and winter?', a: 'Count the days you would really ride. The calculator works on the days a week you type, over 46.4 working weeks, so four days instead of five already allows for bad weather and holidays. The saving scales with the days you type.' },
      { q: 'Do I need to count servicing?', a: 'Yes, if you want the whole picture: tyres, brake pads, chains and a battery after some years. We do not add a figure because no official source gives one; ask your bike shop for its service price. Add it to the bike side when you compare.' },
      { q: 'What if I take the train or bus?', a: 'Replace the car with your weekly fares: the saving is the tickets minus the electricity. Season tickets make that sum large quickly. Switch the calculator to tickets by typing your weekly fares; a folding e-bike can also shorten the bus or taxi leg at either end of a train.' },
    ],
    body: (h) => `<h2>E-bike vs car: commute costs by distance</h2>
${tableTrajets(h, `${EX(h).jours} days a week, 46.4 working weeks, petrol at ${h.P.carburant.essence}p a litre and ${EX(h).mpg} mpg; e-bike ${h.num(WH_MILE, 1)} Wh a mile at ${h.p(h.P.energie.elec)}/kWh.`, WH_MILE)}
<h2>How we count</h2>
<p>Miles a year are the distance each way, twice, times the days a week, times 46.4 weeks: 52 weeks less the 5.6 weeks of statutory paid holiday. Fuel per mile is the price per litre times 4.546 litres per gallon, divided by the miles per gallon. The e-bike uses the energy per mile implied by the makers' best-case range claims for the models on this site; hills, headwinds, a heavy load and the highest assist level use more, so double it for a hilly commute and the saving barely moves. Electricity is the Ofgem cap for ${h.P.energie.periode}; on a cheaper night tariff it is lower still.</p>
<h2>What the sum leaves out</h2>
<p>On the car side: insurance, road tax, MOT, servicing and depreciation, which you keep paying if the car stays on the drive, and save if the e-bike lets you sell a second car. On the bike side: insurance if you take it, servicing, and the end-of-hire fee if you keep a Cycle to Work bike. The ${h.a('cycle-to-work-calculator', 'Cycle to Work calculator')} gives that fee; the ${h.a('e-bike-charging-cost', 'charging page')} works out a charge on your own tariff.</p>`,
  },
});

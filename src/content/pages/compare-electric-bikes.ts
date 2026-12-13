import { defineGuide } from '../../lib/guide-types';
import { VELOS_BRUTS } from '../../lib/velos';

export default defineGuide({
  id: 'compare-electric-bikes', group: 'models', order: 2, vue: 'comparer',
  related: ['electric-bikes', 'best-electric-bike', 'cycle-to-work-calculator'], sources: ['taux', 'eapcFiche'],
  en: {
    slug: 'compare-electric-bikes', nav: 'Compare two bikes', card: 'Put any two bikes of the list face to face.',
    title: 'Compare Electric Bikes UK 2026: Any Two, Side by Side',
    description: `Compare electric bikes in the UK: pick any two of ${VELOS_BRUTS.length} models and see price, battery, weight, torque and load side by side, with the cost through Cycle to Work.`,
    h1: 'Compare two electric bikes side by side',
    intro: () => `Choose two electric bikes to compare. The page shows which one leads on price, battery, weight, torque and load, and on which figures nobody can tell.`,
    resume: () => `Two e-bikes can be compared fairly on five published figures: the price, the size of the battery, the weight, the torque of the motor, and the load left for you and your luggage once the weight of the bike is taken off the maximum. This page decides each one only when both makers print the figure and the two are clearly apart: three per cent for the price, ten for the weight and the load, fifteen for the battery and the torque. Smaller differences disappear on the road. When a figure is missing, the page says so instead of filling the gap. The claimed range is shown but does not decide anything, because every maker measures it in its own way; the battery in watt-hours is a better guide, and dividing it by 15 gives a realistic distance in miles. Nor does the page say which bike feels better. Use it to reduce your list to two, then go and ride both. The address of the page keeps your choice, so you can send a comparison to somebody.`,
    faqs: () => [
      { q: 'Why does the range not decide a winner?', a: 'Because the claims are not measured alike. One maker prints the gentlest mode with a light rider, another an average. The battery capacity is the same unit for all. Divide it by 15 Wh a mile for ordinary riding, by 20 with a load or hills, and you can compare two bikes honestly.' },
      { q: 'What does torque tell me?', a: 'Torque, in newton metres, is how hard the motor pushes, which you feel when setting off and on hills. Between 40 and 50 is enough on the flat; 70 and above helps on steep streets or with children on board. It is not limited by UK law, unlike the rated power.' },
      { q: 'A figure says "not published". Why?', a: 'It was not on the page we read. Some makers leave out the weight or the maximum load, which is a question to put to the shop. We would rather show a gap than copy a number from a site that does not say where it found it.' },
    ],
    body: (h) => `<h2>Two bikes of different types</h2>
<p>You can compare a folder with a cargo bike, but the figures will not choose for you: decide first what the bike must do. Each type has its own page, with its bikes: ${h.a('folding-electric-bike', 'folding')}, ${h.a('cargo-bike', 'cargo')}, ${h.a('electric-mountain-bike', 'mountain')}, ${h.a('electric-hybrid-bike', 'hybrid and commuter')}.</p>
<h2>Comparisons we have written</h2>
<p>For some pairs we add what the figures do not say, such as the fold, the service or the state of the company: ${h.a('brompton-electric-g-line-vs-uto-pro20', 'Brompton G Line or UTO PRO20')}, ${h.a('tern-gsd-s10-vs-benno-boost-evo-6', 'Tern GSD or Benno Boost')}, ${h.a('urban-arrow-family-vs-gazelle-makki-load', 'Urban Arrow or Gazelle Makki')}, ${h.a('vanmoof-s6-vs-cowboy-cross', 'VanMoof S6 or Cowboy Cross')}, ${h.a('specialized-turbo-tero-vs-canyon-pathlite-on', 'Turbo Tero or Pathlite:ON')}.</p>`,
  },
});

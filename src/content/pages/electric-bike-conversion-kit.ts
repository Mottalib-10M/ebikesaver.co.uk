import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'electric-bike-conversion-kit',
  group: 'rules',
  order: 30,
  cas: {
    liste: (h) => [{ titre: `Kit rated ${h.P.eapc.watts} W, help to ${h.P.eapc.mph} mph`, reponse: 'Still a bicycle', detail: 'no licence, tax or insurance' }, { titre: 'Kit rated 500 W or 1,000 W', reponse: 'A motor vehicle', detail: 'even if you never use full power' }, { titre: 'Kit with an off-road mode', reponse: 'A motor vehicle', detail: 'the limit must not be removable' }],
    outil: 'electric-bike-laws-uk', params: 'throttle=marche', texte: 'Check my kit',
  },
  related: ['electric-bike-laws-uk', 'e-bike-throttle-uk', 'electric-bike-insurance', 'cheap-electric-bike'],
  sources: ['eapcFiche', 'eapcRegles', 'lfb', 'dftGuide'],
  en: {
    slug: 'electric-bike-conversion-kit',
    nav: 'Conversion kits',
    card: 'Turning your own bike electric: the same 250 W and 15.5 mph rules, the throttle question and the battery risks.',
    title: 'Electric Bike Conversion Kit UK 2026: Legal and Safe?',
    description: 'Electric bike conversion kits in the UK: the converted bike must meet the EAPC limits of 250 W and 15.5 mph, throttle traps, and battery fire warnings.',
    h1: 'Electric bike conversion kits: legal, and safe?',
    intro: () => `Under the rules, a bike with an electric bike conversion kit is judged like any e-bike. Its rated power, its cut-off speed and its throttle decide what the bike becomes in law.`,
    resume: (h) => `A conversion kit adds a motor, a battery and a controller to a bicycle you already own, in a front or rear wheel or at the pedals. It is a cheaper way to an e-bike, and it keeps a frame you like. The law does not treat kits differently: once fitted, the bike is an electrically assisted pedal cycle only if it meets the same conditions as a factory e-bike, a motor of ${h.P.eapc.watts} W continuous rated power at most and help that stops at ${h.P.eapc.mph} mph, with pedals that propel it. Kits sold with stronger motors, or with a throttle that drives the bike above walking pace, turn the bike into a motor vehicle unless it is approved, with registration, insurance and a licence. The London Fire Brigade adds a safety warning: conversion kits can increase the risk of battery fires if they are poorly installed or use incompatible components. Fit a kit whose battery and charger come from the same maker, have it installed by someone who knows the bike, and check the brakes can stop the extra weight and speed.`,
    faqs: (h) => [
      { q: 'Is a conversion kit legal in the UK?', a: `Yes if the converted bike meets the EAPC rules: ${h.P.eapc.watts} W rated, help stopping at ${h.P.eapc.mph} mph, pedals, no throttle beyond ${h.P.eapc.aideMarche} mph unless approved. The same applies to a kit bought abroad: the UK rules decide, whatever the kit was sold for.` },
      { q: 'Does the converted bike need a plate?', a: 'The information sheet says an EAPC should be marked with the maker, the rated output and the battery voltage or top speed. A kit maker should provide that information for your bike. Keep the kit\'s documents with the bike, in case of a check or an insurance claim.' },
      { q: 'Can a conversion kit go through Cycle to Work?', a: 'The scheme covers cycles and cyclists\' safety equipment. Whether a kit for a bike you already own is accepted depends on your employer and its provider; ask before ordering. A complete new e-bike is the simpler case for a provider: the scheme hires cycles, and a kit on its own is not a cycle.' },
    ],
    body: (h) => `<h2>Electric bike conversion kit types: where the motor goes</h2>
${h.table(['Kit type', 'How it drives', 'What to check'], [['Front hub', 'pulls the front wheel', 'fork strength, especially on a light or carbon fork'], ['Rear hub', 'pushes the rear wheel', 'dropout width and the gears you keep'], ['Mid drive', 'turns the chainring', 'bottom bracket fit and chain wear']], 'General layouts; the kit maker states which bikes each kit fits.', ['l', 'l', 'l'])}
<h2>The legal line, for kits</h2>
<p>Kits are sold across borders, and some are made for markets with other rules. A ${h.P.eapc.watts} W kit with pedal assist that cuts out at ${h.P.eapc.mph} mph keeps your bike a bicycle in law. A 500 W or 1,000 W kit does not. A throttle that only helps up to ${h.P.eapc.aideMarche} mph, a walk assist, is outside type approval; a throttle that drives the bike to ${h.P.eapc.mph} mph needs it. The ${h.a('e-bike-throttle-uk', 'throttle page')} explains approval.</p>
<h2>Is your bike worth converting?</h2>
<p>A kit adds five to eight kilos and a steady push to a frame, brakes and wheels that were not designed for them. Good candidates are steel or aluminium bikes in sound condition, with disc brakes or strong rim brakes and a straightforward bottom bracket. Poor ones are carbon frames, light road forks, old bikes with worn rims, and children's bikes. Ask a workshop to look at the bike before you order: an hour of advice costs less than a kit that does not fit. Then add up the kit, the battery, the new brake pads and the fitting, and compare the total with a complete e-bike, which comes with one warranty for the whole.</p>
<h2>Before you order</h2>
<ol><li>The continuous rated power of the motor, in writing: ${h.P.eapc.watts} W, not a "nominal" figure followed by a higher one.</li><li>The speed at which help stops, and whether a buyer can change it.</li><li>The name of the battery maker, the cells and the charger, and a British address for returns.</li><li>The type of throttle, or none.</li><li>The plate or marking you will put on the frame once the bike is converted, with the rated power and the cut-off speed.</li></ol>
<p>If a seller will not answer the first two questions, the kit is not for a British road. Keep the invoice and the data sheet with the bike: they are what you will show to an insurer, to the police or to the next owner. After fitting, ride the first few miles close to home, then check every bolt again, the torque arm on a hub motor above all, because it stops the axle from turning in the frame. Brake earlier than you used to until you know the new stopping distance.</p>
<h2>Battery safety</h2>
<p>The London Fire Brigade's advice for charging applies to kits as much as to factory bikes: never charge unattended or while asleep, never block an escape route, use the charger supplied or one the maker recommends, and stop using a battery that has been dropped or damaged. A legal kit can still be insured on a cycle policy; a non-compliant one needs motor cover, see ${h.a('electric-bike-insurance', 'insurance')}.</p>`,
  },
});

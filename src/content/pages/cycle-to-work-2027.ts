import { defineGuide } from '../../lib/guide-types';
import { EX } from '../../lib/blocs';

export default defineGuide({
  id: 'cycle-to-work-2027',
  group: 'c2w',
  order: 70,
  outil: { mode: 'regles', futur: true },
  related: ['cycle-to-work-calculator', 'cycle-to-work-scheme', 'cycle-to-work-scotland', 'cycle-to-work-higher-rate'],
  sources: ['gel', 'smic2027', 'taux', 'dftGuide'],
  en: {
    slug: 'cycle-to-work-2027',
    nav: 'What changes in 2027',
    card: 'From April 2027: frozen tax thresholds, a £13.21 minimum wage, and what is still to be announced.',
    title: 'Cycle to Work 2027-28: Tax Thresholds, Minimum Wage, Changes',
    description: 'Cycle to Work in 2027-28: tax and NI thresholds frozen until 2031, the National Living Wage at £13.21 from April 2027, Scottish rates still to be set.',
    h1: 'Cycle to Work in 2027-28: what is known',
    intro: () => `Cycle to Work in 2027: the checker uses the minimum wage that applies from 1 April 2027. Plan a hire that starts in spring with the new floor.`,
    resume: (h) => {
      const N = h.P.smic.prochain;
      return `For the tax year that starts on 6 April 2027, three things are already settled. The Personal Allowance stays at ${h.gbp(h.P.impot.pa)} and the higher rate threshold at ${h.gbp(h.P.ni.uel)} in England, Wales and Northern Ireland: the government's policy paper of ${h.date(h.P.gel.publie)} keeps them, and the matching National Insurance thresholds, frozen until ${h.date(h.P.gel.jusqua)}. So the Cycle to Work saving of 28% at the basic rate and 42% at the higher rate carries on unchanged, unless rates themselves change. The National Living Wage rises to £${N.a21.toFixed(2)} an hour on ${h.date(N.depuis)}, with £${N.a18.toFixed(2)} for 18 to 20 year olds and £${N.a16.toFixed(2)} under 18 and for apprentices: the floor under a salary sacrifice moves up, which matters for part-time and lower-paid staff. What is not known yet is the Scottish income tax bands for 2027-28, which the Scottish Budget sets each winter, and any change to the Department for Transport guidance, still dated ${h.date(h.P.c2w.guideMaj)}.`;
    },
    faqs: (h) => [
      { q: 'Will Cycle to Work still exist in 2027?', a: 'Nothing published by the government ends it. The exemption is in the Income Tax (Earnings and Pensions) Act 2003 and the guidance is still in force. If that changes, this page will say so with the source. The rates the scheme saves are set each year by the Budget.' },
      { q: 'Should I wait for April 2027 to join?', a: 'For most people the saving is the same either side of April, because the thresholds are frozen. A part-time employee close to the minimum wage may find the higher floor from April limits the monthly amount. Prices of bikes change more often than tax thresholds: if the bike you want is in stock now, waiting rarely pays.' },
      { q: 'Are student loan thresholds changing in 2027?', a: 'Some plans rise each April with inflation or by announcement. We will add the 2027-28 thresholds once HMRC publishes its rates for employers; until then the calculator uses 2026-27. The saving only changes by the amount the threshold moves, so for most graduates the difference is a few pounds a year.' },
    ],
    body: (h) => {
      const N = h.P.smic.prochain;
      return `<h2>Cycle to Work and the minimum wage floor from April 2027</h2>
${h.table(['Age band', `From ${h.date(h.P.smic.depuis)}`, `From ${h.date(N.depuis)}`], [['21 and over', `£${h.P.smic.a21.toFixed(2)}`, `£${N.a21.toFixed(2)}`], ['18 to 20', `£${h.P.smic.a18.toFixed(2)}`, `£${N.a18.toFixed(2)}`], ['Under 18', `£${h.P.smic.a16.toFixed(2)}`, `£${N.a16.toFixed(2)}`], ['Apprentice', `£${h.P.smic.apprenti.toFixed(2)}`, `£${N.apprenti.toFixed(2)}`]], 'National Minimum Wage and National Living Wage, per hour.', ['l', 'r', 'r'])}
<p>A full-time employee at 37.5 hours a week needs at least ${h.gbp(N.a21 * 37.5 * 52)} a year after the sacrifice from April 2027, against ${h.gbp(h.P.smic.a21 * 37.5 * 52)} before. On ${h.gbp(26000)}, that leaves room for ${h.gbp(h.M.plancher({ salaire: 26000, mensuel: 0, heures: 37.5, futur: true }).maxMensuel)} a month, enough for a ${h.gbp(h.M.plancher({ salaire: 26000, mensuel: 0, heures: 37.5, futur: true }).maxMensuel * 18)} bike over eighteen months.</p>
<h2>Thresholds frozen to 2031</h2>
<p>The freeze means that pay rises push more employees above ${h.gbp(h.P.ni.uel)} each year, into the band where the scheme saves 42%. It also means the 60% band between ${h.gbp(h.P.impot.taperDebut)} and ${h.gbp(125140)} stays where it is. Nothing in the policy paper touches the Cycle to Work exemption.</p>
<h2>A hire that crosses 6 April</h2>
<p>A twelve-month hire that starts in autumn 2026 runs into 2027-28. Because the rest-of-UK thresholds do not move, the saving is the same in both years. In Scotland, if the 2027-28 bands move, the part of the sacrifice after April will be taxed at the new rates. Our calculator uses ${h.P.taxYear} rates for the whole hire, which we will update when the Scottish Budget is published. Back to the ${h.a('cycle-to-work-calculator', 'calculator')} or the ${h.a('cycle-to-work-scheme', 'rules for 2026-27')}. Example used: ${h.gbp(EX(h).salaire)}.</p>`;
    },
  },
});

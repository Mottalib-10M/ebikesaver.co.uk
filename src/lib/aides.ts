/** Help to get an e-bike outside Cycle to Work (data/aides-2026-12.json), read on the official pages on 13 December 2026. */
import raw from '../data/aides-2026-12.json';

export type Situation = 'salarie' | 'indep' | 'sans' | 'pro';
export type Zone = 'autre' | 'gm' | 'leicester' | 'richmond' | 'islington' | 'londres5' | 'bristol' | 'stratford' | 'ecosse' | 'galles' | 'ni';
export interface Aide { id: string; nom: string; ou: string; zones: Zone[]; pour: Situation[]; etat: 'open' | 'closed'; montant: string; /** Money off a purchase, not a loan of a bike. */ achat?: boolean; /** Individuals cannot apply: an organisation does it for them. */ relais?: boolean; detail: string; url: string; source: string }
export const AIDES = raw as Aide[];
export const AIDES_LU = '2026-12-13';
export const ZONE_NOM: Record<Zone, string> = { autre: 'Elsewhere in England', gm: 'Greater Manchester', leicester: 'Leicester', richmond: 'Richmond upon Thames', islington: 'Islington', londres5: 'City, Westminster, Hackney, Newham, Tower Hamlets', bristol: 'Bristol', stratford: 'Stratford-on-Avon district', ecosse: 'Scotland', galles: 'Wales', ni: 'Northern Ireland' };
export const SITUATION_NOM: Record<Situation, string> = { sans: 'Without a job (retired, studying)', indep: 'Self-employed', salarie: 'Employed', pro: 'A business, charity or group' };
const rang = (a: Aide) => (a.etat === 'closed' ? 2 : a.achat ? 0 : 1);
/** Schemes that concern one situation in one place: money off first, then loans of a bike, then what has closed. */
export const aidesPour = (s: Situation, z: Zone) => AIDES.filter((a) => a.pour.includes(s) && a.zones.includes(z)).sort((a, b) => rang(a) - rang(b));

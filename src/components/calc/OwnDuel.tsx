/** "Your own duel": pick two bikes; the choice is in the address (?a=&b=), the canonical has no parameter; links to the written duel when there is one. */
import { useEffect, useState } from 'react';
import { VELOS_BRUTS, nomVelo, CATEGORIE_NOM, type Velo } from '../../lib/velos';
import { proches } from '../../lib/duel';
import { Ring, Leads, Table, Who, Sources } from './Duel';

const OPTS = [...VELOS_BRUTS].sort((x, y) => nomVelo(x).localeCompare(nomVelo(y), 'en'));
const get = (s: string | null) => VELOS_BRUTS.find((v) => v.slug === s);
interface Props { start: [string, string]; hrefs: Record<string, string>; written: Record<string, string>; costs: Record<string, [string, string]>; calculator: string }
export default function OwnDuel({ start, hrefs, written, costs, calculator }: Props) {
  const [ids, setIds] = useState(start);
  useEffect(() => {
    const q = new URLSearchParams(location.search), a = get(q.get('a')), b = get(q.get('b'));
    if (a) setIds([a.slug, b && b !== a ? b.slug : proches(a)[0].slug]);
  }, []);
  const set = (i: number, s: string) => { const n: [string, string] = i ? [ids[0], s] : [s, ids[1]]; setIds(n); history.replaceState(null, '', `${location.pathname}?a=${n[0]}&b=${n[1]}`); };
  const [a, b] = ids.map((s) => get(s)!) as [Velo, Velo], page = written[[...ids].sort().join('|')];
  return (
    <div data-duel>
      <form className="filters mb-4" onSubmit={(e) => e.preventDefault()} aria-label="Choose two bikes">
        {[0, 1].map((i) => <label key={i} className="f-wide">{i ? 'Second bike' : 'First bike'}<select value={ids[i]} onChange={(e) => set(i, e.currentTarget.value)}>{OPTS.map((v) => <option key={v.slug} value={v.slug} disabled={ids[1 - i] === v.slug}>{nomVelo(v)}</option>)}</select></label>)}
      </form>
      <div data-resultat aria-live="polite">
        <Ring a={a} b={b} hrefs={hrefs} />
        {a.category !== b.category && <p className="mt-2 text-sm text-navy-900">Two different types ({CATEGORIE_NOM[a.category].toLowerCase()}, {CATEGORIE_NOM[b.category].toLowerCase()}): decide on the use first, then on the figures.</p>}
        {page && <p className="mt-3 font-medium"><a href={page} className="text-accent-700 underline">Read our full comparison of these two bikes</a></p>}
      </div>
      <h2 className="mb-3 mt-8 text-xl font-bold text-navy-900">Compare electric bikes: every figure</h2>
      <Table a={a} b={b} />
      <h2 className="mb-3 mt-8 text-xl font-bold text-navy-900">Who leads, on the published figures</h2>
      <Leads a={a} b={b} />
      <h2 className="mb-2 mt-8 text-xl font-bold text-navy-900">Which one for whom?</h2>
      <Who a={a} b={b} hrefs={hrefs} />
      <h2 className="mb-2 mt-8 text-xl font-bold text-navy-900">Through Cycle to Work</h2>
      <p className="mb-2 text-sm text-navy-700">Example, not your result: £32,000 a year in England, no student loan. Kept: hire extended to year 4, then 7% of the price.</p>
      <div className="leads wins">{[a, b].map((v) => <div key={v.slug} className={v === b ? 'win-b' : undefined}><small>{nomVelo(v)}</small><strong>{costs[v.slug][1]} to keep it</strong><span>Fee included. {costs[v.slug][0]} if you give the bike back. <a href={`${calculator}?prix=${v.priceGBP}`} className="underline">With my salary</a></span></div>)}</div>
      <Sources a={a} b={b} />
    </div>
  );
}

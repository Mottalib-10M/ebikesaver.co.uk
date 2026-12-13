/** Face to face of two bikes: photos, who leads, table, who it suits. Static on the written duels, live in OwnDuel. */
import { nomVelo, photoVelo, altVelo, gbpRond, type Velo } from '../../lib/velos';
import { avances, donnees, indecis, pourQui, VIDE } from '../../lib/duel';

type P = { a: Velo; b: Velo; hrefs: Record<string, string> };
export function Ring({ a, b, hrefs }: P) {
  return <div className="face">{[a, b].map((v) => (
    <figure key={v.slug}>
      <img className="bike-photo" src={photoVelo(v)} width={v.photo.width} height={v.photo.height} alt={altVelo(v)} decoding="async" />
      <a href={hrefs[v.slug]} className="bike-name">{nomVelo(v)}</a>
      <p className="bike-price">{gbpRond(v.priceGBP)}{v.priceSeen && <span className="bike-offer">price seen in {v.priceSeen}</span>}{v.offerGBP && <span className="bike-offer">list price; offer {gbpRond(v.offerGBP)}</span>}</p>
      <figcaption>Photo: <a href={v.photo.source} target="_blank" rel="nofollow noopener" className="underline">{v.photo.author}</a>, <a href={v.photo.licenceUrl} target="_blank" rel="license nofollow noopener" className="underline">{v.photo.licence}</a>{v.photo.note ? `; ${v.photo.note}` : ''}</figcaption>
    </figure>))}</div>;
}
export function Leads({ a, b }: { a: Velo; b: Velo }) {
  const l = avances(a, b), reste = indecis(a, b);
  return <>
    <div className="leads wins">{l.map((x) => <div key={x.id} className={x.v.slug === b.slug ? 'win-b' : undefined}><small>{x.titre}</small><strong>{nomVelo(x.v)}</strong><span>{x.detail}</span></div>)}</div>
    {reste.length > 0 && <p className="mt-2 text-center text-sm text-navy-700">No winner on {reste.join(', ')}.</p>}
  </>;
}
export function Table({ a, b }: { a: Velo; b: Velo }) {
  const x = donnees(a), y = donnees(b);
  return <div data-duel-table className="duel-table">
    <div className="duel-head"><p className="sr-only">Figure</p><span>{nomVelo(a)}</span><span>{nomVelo(b)}</span></div>
    {x.map(([k, u], i) => <div key={k}><p>{k}</p>{[u, y[i][1]].map((t, j) => <span key={j} className={t === VIDE ? 'italic text-navy-600' : ''}>{t}</span>)}</div>)}
  </div>;
}
export function Who({ a, b, hrefs }: P) {
  return <ul className="m-0 list-none space-y-2 p-0 text-navy-900">{[[a, b], [b, a]].map(([v, w]) => <li key={v.slug}><a href={hrefs[v.slug]} className="font-semibold text-accent-700 underline">{nomVelo(v)}</a>: {pourQui(v, w)}</li>)}</ul>;
}
export function Sources({ a, b }: { a: Velo; b: Velo }) {
  return <p className="mt-3 text-sm text-navy-700">Prices: {[a, b].map((v, i) => <span key={v.slug}>{i ? '; ' : ''}{nomVelo(v)}, <a href={v.specUrl} target="_blank" rel="nofollow noopener" className="underline">{v.priceSource}</a>{v.priceNote ? ` (${v.priceNote})` : ''}</span>)}. Read on 12 and 13 December 2026. Range is the claim for the gentlest mode; expect less.</p>;
}

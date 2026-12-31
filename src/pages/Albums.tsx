import { LayoutGrid, List, Search, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'

import { AlbumCard } from '../components/AlbumCard'
import { Button } from '../components/Button'
import { Chip } from '../components/Chip'
import { Disc } from '../components/Disc'
import { EmptyState } from '../components/EmptyState'
import { PageHead } from '../components/Section'
import { ALBUMS, ARTISTS, DECADE_FILTERS, GENRES, type Album } from '../data'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const SORTS = [
  { value: 'new', label: 'Newest first' },
  { value: 'old', label: 'Oldest first' },
  { value: 'az', label: 'Title A to Z' },
  { value: 'artist', label: 'Artist A to Z' },
] as const
const SORT_VALUES: readonly string[] = SORTS.map((s) => s.value)

/** Keeps a URL parameter only when it names a real option. */
const oneOf = (value: string | null, allowed: readonly string[], fallback = '') => (value && allowed.includes(value) ? value : fallback)

function filterAlbums(albums: Album[], p: URLSearchParams) {
  const q = (p.get('q') ?? '').trim().toLowerCase()
  const genres = (p.get('genre') ?? '').split(',').filter(Boolean)
  const decade = p.get('decade')
  const artist = p.get('artist')
  const sort = oneOf(p.get('sort'), SORT_VALUES, 'new')
  const out = albums.filter(
    (a) =>
      (!q || [a.title, a.artist, a.label, ...a.genres].some((s) => s.toLowerCase().includes(q))) &&
      (!genres.length || genres.every((g) => a.genres.includes(g))) &&
      (!decade || `${Math.floor(a.year / 10) * 10}s` === decade) &&
      (!artist || a.artist === artist),
  )
  return out.sort((a, b) => (sort === 'old' ? a.year - b.year : sort === 'az' ? a.title.localeCompare(b.title) : sort === 'artist' ? a.artist.localeCompare(b.artist) || a.year - b.year : b.year - a.year || a.title.localeCompare(b.title)))
}

const selectCls = 'h-10 appearance-none rounded-sm border border-line bg-card pr-8 pl-3 text-[0.82rem] transition-colors hover:border-ink bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%2712%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23141414%27 stroke-width=%272%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E")] bg-[position:right_0.7rem_center] bg-no-repeat'

export function Albums() {
  useDocumentTitle('Albums')
  const [params, setParams] = useSearchParams()
  const view = params.get('view') === 'list' ? 'list' : 'grid'
  const genres = (params.get('genre') ?? '').split(',').filter(Boolean)
  // The search box keeps its own text so typing never waits on the URL.
  const qParam = params.get('q') ?? ''
  const [q, setQ] = useState(qParam)
  // Keep the input in step when the URL changes from outside (back/forward, links).
  useEffect(() => setQ(qParam), [qParam])
  const decade = oneOf(params.get('decade'), DECADE_FILTERS)
  const artist = oneOf(params.get('artist'), ARTISTS)
  const sort = oneOf(params.get('sort'), SORT_VALUES, 'new')
  const albums = useMemo(() => filterAlbums(ALBUMS, params), [params])
  const filtered = ['q', 'genre', 'decade', 'artist'].some((k) => params.get(k))

  const set = (key: string, value: string | null) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true },
    )
  }
  const toggleGenre = (g: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        const cur = (prev.get('genre') ?? '').split(',').filter(Boolean)
        const value = (cur.includes(g) ? cur.filter((x) => x !== g) : [...cur, g]).join(',')
        if (value) next.set('genre', value)
        else next.delete('genre')
        return next
      },
      { replace: true },
    )
  const reset = () => {
    setQ('')
    setParams(view === 'list' ? { view: 'list' } : {}, { replace: true })
  }

  return (
    <>
      <PageHead title="Albums" intro="Every record on the wall, from the first heavy riff to the newest obsession. Filter by genre, decade or artist — the filters live in the URL, so a view can be shared." />

      <div className="mx-auto max-w-[90rem] px-4 md:px-6">
        <div className="flex flex-col gap-4 border-y border-line py-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative block w-full lg:max-w-xs">
              <span className="sr-only">Search records, artists and labels</span>
              <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-faint" />
              <input
                type="search"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value)
                  set('q', e.target.value || null)
                }}
                placeholder="Search title, artist, label"
                className="h-10 w-full rounded-sm border border-line bg-card pr-3 pl-9 text-[0.86rem] placeholder:text-faint transition-colors hover:border-ink"
              />
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <label>
                <span className="sr-only">Decade</span>
                <select className={selectCls} value={decade} onChange={(e) => set('decade', e.target.value || null)}>
                  <option value="">Any decade</option>
                  {DECADE_FILTERS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="sr-only">Artist</span>
                <select className={selectCls} value={artist} onChange={(e) => set('artist', e.target.value || null)}>
                  <option value="">Any artist</option>
                  {ARTISTS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="sr-only">Sort</span>
                <select className={selectCls} value={sort} onChange={(e) => set('sort', e.target.value === 'new' ? null : e.target.value)}>
                  {SORTS.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
              <div role="group" aria-label="Layout" className="flex rounded-sm border border-line p-0.5">
                {(
                  [
                    ['grid', 'Grid', LayoutGrid],
                    ['list', 'Index', List],
                  ] as const
                ).map(([v, label, Icon]) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={view === v}
                    onClick={() => set('view', v === 'grid' ? null : v)}
                    className={cx('inline-flex h-9 items-center gap-1.5 rounded-[4px] px-3 text-[0.8rem] transition-colors', view === v ? 'bg-ink text-paper' : 'text-muted hover:text-ink')}
                  >
                    <Icon className="size-3.5" aria-hidden />
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Genres">
            {GENRES.map((g) => (
              <Chip key={g} pressed={genres.includes(g)} count={ALBUMS.filter((a) => a.genres.includes(g)).length} onClick={() => toggleGenre(g)}>
                {g}
              </Chip>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between py-4 text-credit text-muted" aria-live="polite">
          <span>
            {albums.length} {albums.length === 1 ? 'record' : 'records'}
          </span>
          {filtered && (
            <button type="button" onClick={reset} className="link inline-flex min-h-10 items-center gap-1 text-ink">
              <X className="size-3.5" aria-hidden />
              Clear filters
            </button>
          )}
        </div>

        {albums.length === 0 ? (
          <EmptyState
            title="No records match"
            body="Try fewer genres, or search for an artist or a label."
            action={
              <Button size="sm" variant="secondary" onClick={reset}>
                Clear filters
              </Button>
            }
          />
        ) : view === 'grid' ? (
          <div className="grid grid-cols-2 gap-x-5 gap-y-12 pt-4 md:grid-cols-3 xl:grid-cols-4">
            {albums.map((a) => (
              <AlbumCard key={a.slug} album={a} />
            ))}
          </div>
        ) : (
          <AlbumIndex albums={albums} />
        )}
      </div>
    </>
  )
}

/** The index view: one ruled row per record with a small disc. */
function AlbumIndex({ albums }: { albums: Album[] }) {
  return (
    <table className="w-full border-collapse text-left text-[0.86rem]">
      <thead>
        <tr className="border-b border-ink text-label text-muted">
          <th scope="col" className="py-2 font-normal">
            Title
          </th>
          <th scope="col" className="hidden py-2 font-normal md:table-cell">
            Artist
          </th>
          <th scope="col" className="hidden py-2 font-normal lg:table-cell">
            Genre
          </th>
          <th scope="col" className="hidden py-2 font-normal sm:table-cell">
            Label
          </th>
          <th scope="col" className="py-2 text-right font-normal">
            Year
          </th>
        </tr>
      </thead>
      <tbody>
        {albums.map((a) => (
          <tr key={a.slug} className="group border-b border-line transition-colors hover:bg-paper-2">
            <td className="py-2.5 pr-4">
              <Link to={`/albums/${a.slug}`} className="flex items-center gap-3 rounded-sm">
                <span className="w-11 shrink-0 [perspective:600px]">
                  <Disc album={a} depth={2} className="[transform:rotateX(30deg)_rotateY(-20deg)]" />
                </span>
                <span className="font-display text-[1.2rem] leading-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{a.title}</span>
              </Link>
            </td>
            <td className="hidden py-2.5 pr-4 text-muted md:table-cell">{a.artist}</td>
            <td className="hidden py-2.5 pr-4 text-muted lg:table-cell">{a.genres.join(', ')}</td>
            <td className="hidden py-2.5 pr-4 text-muted sm:table-cell">{a.label}</td>
            <td className="py-2.5 text-right tabular-nums">{a.year}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
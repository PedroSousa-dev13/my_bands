import { Link } from 'react-router'

import type { Album } from '../../data'
import type { DecadeShelf } from '../../domain/timeline'
import { Disc } from '../Disc'

/** A record on a shelf: disc, title, artist and year always visible. */
function ShelfRecord({ album, feature = false }: { album: Album; feature?: boolean }) {
  return (
    <Link to={`/albums/${album.slug}`} className="group flex items-center gap-3 rounded-sm">
      <Disc
        album={album}
        depth={feature ? 4 : 3}
        className={
          feature
            ? 'w-20 shrink-0 transition-transform duration-(--duration-base) ease-(--ease-out-soft) group-hover:-translate-y-1'
            : 'w-12 shrink-0 transition-transform duration-(--duration-base) ease-(--ease-out-soft) group-hover:-translate-y-0.5'
        }
      />
      <span className="min-w-0">
        <span
          className={
            feature
              ? 'block font-display text-[1.5rem] leading-[1.05] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4'
              : 'block font-display text-[1.05rem] leading-[1.1] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[3px]'
          }
        >
          {album.title}
        </span>
        <span className={feature ? 'mt-1 block text-[0.9rem] text-muted' : 'mt-0.5 block text-credit text-muted'}>
          {album.artist}
          <span className="text-faint"> · </span>
          <span className="tabular-nums">{album.year}</span>
        </span>
      </span>
    </Link>
  )
}

/**
 * Tablets and desktops: the collection on decade shelves, two per row. Every
 * shelf names its years and count, and every record shows its title, artist
 * and year without relying on hover.
 */
export function DecadeShelves({ shelves }: { shelves: DecadeShelf[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {shelves.map((shelf) => {
        const single = shelf.albums.length === 1
        const range = shelf.from === shelf.to ? `${shelf.from}` : `${shelf.from}–${shelf.to}`
        return (
          <section
            key={shelf.label}
            aria-label={`${shelf.label} shelf`}
            className="flex flex-col rounded-sm border border-line bg-card p-5 lg:p-6"
          >
            <div className="flex items-baseline justify-between gap-3 border-b border-rule pb-3">
              <h3 className="font-display text-[1.65rem] leading-none">{shelf.label}</h3>
              <p className="text-credit text-muted">
                {range}
                <span className="text-faint"> · </span>
                {shelf.albums.length} {single ? 'record' : 'records'}
              </p>
            </div>
            {single ? (
              <div className="flex flex-1 items-center pt-5">
                <ShelfRecord album={shelf.albums[0]} feature />
              </div>
            ) : (
              <div className="grid content-start gap-x-6 gap-y-5 pt-5 lg:grid-cols-2">
                {shelf.albums.map((a) => (
                  <ShelfRecord key={a.slug} album={a} />
                ))}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}

import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { CreditsTable, Take } from '../components/Credits'
import { Disc } from '../components/Disc'
import { AlbumCard } from '../components/AlbumCard'
import { Section } from '../components/Section'
import { ALBUMS, IMAGES, findAlbum, type Album as AlbumT } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function AlbumPage() {
  const { slug = '' } = useParams()
  const album = findAlbum(slug)
  if (!album) return <NotFound />
  return <AlbumDetail key={album.slug} album={album} />
}

function AlbumDetail({ album }: { album: AlbumT }) {
  useDocumentTitle(`${album.title} — ${album.artist}`)
  const more = ALBUMS.filter((a) => a.slug !== album.slug && a.genres.some((g) => album.genres.includes(g))).slice(0, 4)

  const rows = [
    { label: 'Artist', value: [album.artist] },
    { label: 'Year', value: [String(album.year)] },
    { label: 'Label', value: [album.label] },
    { label: 'Country', value: [album.country] },
    { label: 'Genre', value: [album.genres.join(', ')] },
  ]

  return (
    <article>
      <div className="mx-auto grid max-w-[90rem] gap-10 px-4 pt-6 md:grid-cols-[minmax(0,26rem)_1fr] md:gap-12 md:px-6 md:pt-8">
        <div>
          <Link to="/albums" className="inline-flex min-h-10 items-center gap-1.5 text-credit text-muted hover:text-ink">
            <ArrowLeft className="size-3.5" aria-hidden />
            All records
          </Link>
          <p className="mt-6 text-label font-medium text-muted">{album.label}</p>
          <h1 className="mt-2 font-display text-display">{album.title}</h1>
          <p className="mt-1 font-display text-[1.3rem] text-muted">{album.artist}</p>
          <p className="mt-5 font-display text-[1.3rem] leading-snug">{album.hook}</p>
          <CreditsTable rows={rows} className="mt-6" />
        </div>

        <div className="relative flex min-h-[22rem] items-center justify-center [perspective:1800px] md:min-h-[38rem]">
          <div className="w-[78%] max-w-[36rem] [transform-style:preserve-3d]">
            <Disc album={album} spin depth={8} className="[transform:rotateZ(-14deg)_rotateX(34deg)_rotateY(-22deg)]" />
          </div>
        </div>
      </div>

      {album.fold && (
        <figure className="mx-auto mt-14 max-w-[90rem] px-4 md:px-6">
          <img src={IMAGES[album.fold]} alt={`Sleeve photo, ${album.title} by ${album.artist}`} className="aspect-[2.2/1] w-full rounded-md object-cover" loading="lazy" />
        </figure>
      )}

      <div className="mx-auto mt-14 grid max-w-[90rem] gap-12 px-4 md:grid-cols-[minmax(0,26rem)_1fr] md:px-6">
        <div className="flex flex-col gap-4 text-[0.95rem] leading-relaxed text-ink-2">
          <h2 className="text-label text-muted">Why it is on the wall</h2>
          {album.story.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
        <div className="grid content-center gap-10 sm:grid-cols-2">
          {album.takes.map((t) => (
            <Take key={t} text={t} size="lg" />
          ))}
        </div>
      </div>

      {more.length > 0 && (
        <Section title="More like this" link={{ label: 'All records', to: '/albums' }} className="mt-20">
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {more.map((a) => (
              <AlbumCard key={a.slug} album={a} />
            ))}
          </div>
        </Section>
      )}
    </article>
  )
}
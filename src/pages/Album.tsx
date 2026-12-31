import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { Button } from '../components/Button'
import { CreditsTable, Take } from '../components/Credits'
import { Disc } from '../components/Disc'
import { AlbumCard } from '../components/AlbumCard'
import { Section } from '../components/Section'
import { ALBUMS, IMAGES, findAlbum, type Album as AlbumT } from '../data'
import { play, stop, useListen } from '../lib/listen'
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
  const listen = useListen()
  const clip = album.listen
  const mine = clip && listen.videoId === clip.videoId ? listen.state : 'idle'
  const related = ALBUMS.filter((a) => a.slug !== album.slug && a.genres.some((g) => album.genres.includes(g)))
  const more = (
    related.length > 0
      ? related
      : ALBUMS.filter((a) => a.slug !== album.slug).sort((a, b) => Math.abs(a.year - album.year) - Math.abs(b.year - album.year))
  ).slice(0, 4)
  const moreTitle = related.length > 0 ? 'More like this' : 'More from the wall'

  const rows = [
    { label: 'Artist', value: [album.artist] },
    { label: 'Year', value: [String(album.year)] },
    { label: 'Label', value: [album.label] },
    { label: 'Country', value: [album.country] },
    { label: 'Genre', value: [album.genres.join(', ')] },
  ]

  return (
    <article>
      <div className="mx-auto grid max-w-[90rem] gap-10 px-4 pt-6 md:grid-cols-[minmax(0,26rem)_1fr] md:gap-12 md:px-6 md:pt-8 lg:grid-cols-[minmax(0,31rem)_1fr]">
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

          {clip && (
            <div className="mt-8 border-t border-ink pt-4">
              <h2 className="text-label text-muted">Listen</h2>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant={mine === 'playing' ? 'primary' : 'secondary'}
                  loading={mine === 'loading'}
                  onClick={() => {
                    if (mine === 'playing' || mine === 'loading' || mine === 'paused') stop()
                    else void play(clip.videoId)
                  }}
                >
                  {mine === 'playing' || mine === 'paused' ? 'Stop' : 'Listen'}
                </Button>
                <span className="text-[0.78rem] text-faint">{clip.label}</span>
              </div>
              {mine === 'failed' && (
                <p className="mt-2 text-[0.8rem] text-muted">
                  The player could not load.{' '}
                  <a href={`https://www.youtube.com/watch?v=${clip.videoId}`} target="_blank" rel="noreferrer" className="link">
                    Open on YouTube
                  </a>
                </p>
              )}
            </div>
          )}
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

      <div className="mx-auto mt-14 grid max-w-[90rem] gap-12 px-4 md:grid-cols-[minmax(0,26rem)_1fr] md:px-6 lg:grid-cols-[minmax(0,31rem)_1fr]">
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
        <Section title={moreTitle} link={{ label: 'All records', to: '/albums' }} className="mt-20">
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
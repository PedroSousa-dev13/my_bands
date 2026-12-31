import { useState } from 'react'

import { AlbumCard } from '../components/AlbumCard'
import { DiscStage } from '../components/DiscStage'
import { Section } from '../components/Section'
import { WallTimeline } from '../components/WallTimeline'
import { ALBUMS, FEATURED, HOME, findAlbum, type Album } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const featured = FEATURED.map(findAlbum).filter((a): a is Album => Boolean(a))
/** A fixed teaser from the collection, so the grid never changes while the reel spins. */
const collection = ALBUMS.slice(0, 4)

export function Home() {
  useDocumentTitle()
  const [active, setActive] = useState(0)
  if (featured.length === 0 || !featured[active]) return null
  return (
    <>
      <DiscStage albums={featured} active={active} onChange={setActive} />

      <Section id="collection" title={HOME.collectionTitle} link={{ label: HOME.collectionLink, to: '/albums' }} className="mt-16 md:mt-24">
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {collection.map((a) => (
            <AlbumCard key={a.slug} album={a} />
          ))}
        </div>
      </Section>

      <WallTimeline />
    </>
  )
}
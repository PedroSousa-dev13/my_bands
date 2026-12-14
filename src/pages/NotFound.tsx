import { Button } from '../components/Button'
import { Disc } from '../components/Disc'
import { ALBUMS } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Page not found')
  const album = ALBUMS[Math.floor(ALBUMS.length / 2)]
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 pt-16 text-center md:pt-24">
      {album && (
        <div className="w-56 [perspective:1400px] md:w-72">
          <Disc album={album} spin className="[transform:rotateZ(-14deg)_rotateX(40deg)_rotateY(-24deg)]" />
        </div>
      )}
      <p className="mt-10 text-label text-muted">Error 404</p>
      <h1 className="mt-2 font-display text-display">This record is missing</h1>
      <p className="mt-4 max-w-md text-[0.95rem] text-muted">The page you wanted is not on the wall yet. Try the album index or start from the reel.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        <Button to="/albums">Browse records</Button>
        <Button to="/" variant="secondary">
          Back to the start
        </Button>
      </div>
    </div>
  )
}
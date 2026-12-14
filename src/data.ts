// Every string, album, note and image on the site lives here.
//
// PLACEHOLDER COLLECTION: the eight albums below are real records with real
// metadata (artist, year, label), chosen to exercise every part of the design.
// The `hook`, `story` and `takes` texts are stand-ins — swap the whole list
// for your own collection when ready. Nothing on the site is sold: this is an
// expository page about records, not a shop.

/** All photography goes through this map. Swap the files in public/images/ or
 * point an entry at your own covers and sleeve photos. */
export const IMAGES = {
  'cover-master-of-puppets': '/images/cover-master-of-puppets.webp',
  'fold-master-of-puppets': '/images/fold-master-of-puppets.webp',
  'cover-paranoid': '/images/cover-paranoid.webp',
  'fold-paranoid': '/images/fold-paranoid.webp',
  'cover-reign-in-blood': '/images/cover-reign-in-blood.webp',
  'fold-reign-in-blood': '/images/fold-reign-in-blood.webp',
  'cover-painkiller': '/images/cover-painkiller.webp',
  'fold-painkiller': '/images/fold-painkiller.webp',
  'cover-altars-of-madness': '/images/cover-altars-of-madness.webp',
  'fold-altars-of-madness': '/images/fold-altars-of-madness.webp',
  'cover-among-the-living': '/images/cover-among-the-living.webp',
  'fold-among-the-living': '/images/fold-among-the-living.webp',
  'cover-blackwater-park': '/images/cover-blackwater-park.webp',
  'fold-blackwater-park': '/images/fold-blackwater-park.webp',
  'cover-aenima': '/images/cover-aenima.webp',
  'fold-aenima': '/images/fold-aenima.webp',
} as const
export type ImageKey = keyof typeof IMAGES

export const STUDIO = {
  name: 'Metal Beasts',
  wordmark: 'Metal Beasts',
  tagline: 'A personal wall of records — the metal that raised me, kept honest and added to as it goes.',
  email: 'hello@example.com',
}

export const NAV = [
  { label: 'Albums', to: '/albums' },
] as const

export const INDEX_MENU = [
  { label: 'All records', to: '/albums', hint: 'The full collection' },
  { label: 'Album index', to: '/albums?view=list', hint: 'Artist, year and label' },
  { label: 'Always spinning', to: '/#spinning', hint: 'The home reel' },
] as const

/** How the title is printed on the disc label. */
export type DiscPrint = {
  /** Ink colour for the printed title and credits ring. */
  ink: string
  /** Where the title sits: top arc, or straight across the lower half. */
  place: 'top' | 'bottom' | 'none'
  /** Optional dark veil over the art so printed type reads. */
  veil?: 'top' | 'bottom'
}

export type Album = {
  slug: string
  title: string
  artist: string
  year: number
  label: string
  country: string
  genres: string[]
  /** One line, under the disc and at the top of the page. */
  hook: string
  /** Personal notes, longer, on the page. */
  story: string[]
  /** Two short takes shown under the carousel. */
  takes: string[]
  cover: ImageKey
  fold: ImageKey
  print: DiscPrint
}

export const ALBUMS: Album[] = [
  {
    slug: 'master-of-puppets',
    title: 'Master of Puppets',
    artist: 'Metallica',
    year: 1986,
    label: 'Elektra',
    country: 'United States',
    genres: ['Thrash metal'],
    hook: 'The title track runs eight minutes and never once loosens its grip.',
    story: [
      'The record where thrash stopped being a sprint and became architecture: riffs stacked on riffs, each one handed to the next without a seam. The title track runs over eight minutes and never repeats a bar for effect.',
      'Everything that follows — the clean arpeggios, the tempo traps, the ending that just stops — became the vocabulary half of metal still speaks.',
    ],
    takes: ['Eight minutes, no filler.', 'The lesson every thrash record after it had to learn.'],
    cover: 'cover-master-of-puppets',
    fold: 'fold-master-of-puppets',
    print: { ink: '#ffffff', place: 'none' },
  },
  {
    slug: 'paranoid',
    title: 'Paranoid',
    artist: 'Black Sabbath',
    year: 1970,
    label: 'Vertigo',
    country: 'United Kingdom',
    genres: ['Heavy metal', 'Doom metal'],
    hook: 'The album that invented the sound everything else here is measured against.',
    story: [
      'Recorded in a couple of days between tour dates, Paranoid is the blueprint: down-tuned riffs tuned by an accident of a factory injury, solos that wail instead of shred, and lyrics about loss that teenage listeners understood better than the critics did.',
      'War Pigs opens it like a warning; the title track was cut in as a last-minute filler and became the hit. Both halves — protest and paranoia — are the same muscle.',
    ],
    takes: ['Where the whole genre starts.', 'A filler track that became the anthem.'],
    cover: 'cover-paranoid',
    fold: 'fold-paranoid',
    print: { ink: '#f4f1ea', place: 'top', veil: 'top' },
  },
  {
    slug: 'reign-in-blood',
    title: 'Reign in Blood',
    artist: 'Slayer',
    year: 1986,
    label: 'Def Jam',
    country: 'United States',
    genres: ['Thrash metal'],
    hook: 'Twenty-nine minutes, no ballads, no mercy.',
    story: [
      'The shortest record on this wall and the one that ends the argument about how fast metal can go before it stops being music. Every song is under four minutes; Angel of Death opens on one of the most controversial riffs ever recorded, and the album never lets up from there.',
      'It produced the whole extremity family tree — death, black and grindcore all trace a line back to this half hour.',
    ],
    takes: ['Twenty-nine minutes that rewired the genre.', 'Fast is a technique; this is a threat.'],
    cover: 'cover-reign-in-blood',
    fold: 'fold-reign-in-blood',
    print: { ink: '#efefef', place: 'top' },
  },
  {
    slug: 'painkiller',
    title: 'Painkiller',
    artist: 'Judas Priest',
    year: 1990,
    label: 'Columbia',
    country: 'United Kingdom',
    genres: ['Heavy metal'],
    hook: 'A machine built to demonstrate that no band outriffs this one.',
    story: [
      'Judas Priest answered the speed of thrash by getting faster and more precise at the same time — the drumming alone on the title track redefined what a heavy band could physically play. Halford sings like the record is trying to throw him off.',
      'It is the last album of the classic run and the most extreme thing the band ever put out: one long dare, from the first tremolo to the last scream.',
    ],
    takes: ['The title track is a dare, start to finish.', 'Heavy metal at its most athletic.'],
    cover: 'cover-painkiller',
    fold: 'fold-painkiller',
    print: { ink: '#24304d', place: 'top' },
  },
  {
    slug: 'altars-of-madness',
    title: 'Altars of Madness',
    artist: 'Morbid Angel',
    year: 1989,
    label: 'Earache',
    country: 'United States',
    genres: ['Death metal'],
    hook: 'Death metal with occult homework and a shredder at the wheel.',
    story: [
      'Recorded in a Florida studio on a budget that sounds like no budget at all, Altars made death metal cosmic: tremolo riffs that drone instead of chug, and a guitar voice that quotes jazz phrasing over blast beats, years before anyone thought to.',
      'The lyrics borrow from Sumerian myth, the production is a blur, and the whole thing plays like a ritual rather than a song cycle.',
    ],
    takes: ['Blast beats with an occult vocabulary.', 'The Florida sound, first and best.'],
    cover: 'cover-altars-of-madness',
    fold: 'fold-altars-of-madness',
    print: { ink: '#e8edf1', place: 'top', veil: 'top' },
  },
  {
    slug: 'among-the-living',
    title: 'Among the Living',
    artist: 'Anthrax',
    year: 1987,
    label: 'Island',
    country: 'United States',
    genres: ['Thrash metal'],
    hook: 'Thrash with a sense of humour and a hook you can shout back.',
    story: [
      'The big-four record that smiles: riffs lifted straight from Eddie Cochran and the Ramones, wrapped in galloping thrash and lyrics about Stephen King, westerns and social dread. Caught in a Mosh is the template for every mosh anthem that followed.',
      'It proved the genre could be fast and funny, bleak and catchy, in the same three minutes.',
    ],
    takes: ['Funny and ferocious at once.', 'The mosh anthem template.'],
    cover: 'cover-among-the-living',
    fold: 'fold-among-the-living',
    print: { ink: '#ffffff', place: 'bottom', veil: 'bottom' },
  },
  {
    slug: 'blackwater-park',
    title: 'Blackwater Park',
    artist: 'Opeth',
    year: 2001,
    label: 'Music for Nations',
    country: 'Sweden',
    genres: ['Progressive metal', 'Death metal'],
    hook: 'Eleven minutes that move from a whisper to a roar and back.',
    story: [
      'Opeth spent a decade welding death metal to 70s prog; Blackwater Park is the weld that holds. The title track runs eleven minutes through acoustic passages, mellotrons and full growling fury without ever changing gear — it changes weather instead.',
      'It set the rules for a whole generation of "heavy, but dynamic" records.',
    ],
    takes: ['Heavy music that knows dynamic range.', 'Eleven minutes, no dead air.'],
    cover: 'cover-blackwater-park',
    fold: 'fold-blackwater-park',
    print: { ink: '#fff6e6', place: 'top', veil: 'top' },
  },
  {
    slug: 'aenima',
    title: 'Ænima',
    artist: 'Tool',
    year: 1996,
    label: 'Zoo Entertainment',
    country: 'United States',
    genres: ['Progressive metal'],
    hook: 'Math rock played at arena scale, with a smirk under the mysticism.',
    story: [
      'Tool took the alt-metal boom and out-built everyone in it: riffs in 13/8, basslines that lead, and a rhythm section that locks like a watch. Ænima is their most complete record — funny, sinister and enormous in the same verse.',
      'It is the proof that heavy music can be cerebral without going hollow.',
    ],
    takes: ['Odd time signatures you can dance to.', 'Heavy and cerebral, no dead weight.'],
    cover: 'cover-aenima',
    fold: 'fold-aenima',
    print: { ink: '#fff4ec', place: 'bottom', veil: 'bottom' },
  },
]

export const findAlbum = (slug: string) => ALBUMS.find((a) => a.slug === slug)

/** The records on the home-page disc reel, in order. */
export const FEATURED = ['master-of-puppets', 'paranoid', 'reign-in-blood', 'painkiller', 'altars-of-madness', 'among-the-living', 'blackwater-park', 'aenima']

/** Every genre in the collection, for the filter chips. */
export const GENRES = [...new Set(ALBUMS.flatMap((a) => a.genres))].sort()

/** Every decade in the collection, for the decade filter. */
export const DECADES = [...new Set(ALBUMS.map((a) => `${Math.floor(a.year / 10) * 10}s`))].sort()

/** Every artist in the collection, for the artist filter. */
export const ARTISTS = [...new Set(ALBUMS.map((a) => a.artist))].sort()

// ---------------------------------------------------------------- copy

export const HOME = {
  collectionTitle: 'From the collection',
  collectionLink: 'All records',
  spinningTitle: 'Always spinning',
  picks: ['reign-in-blood', 'painkiller', 'blackwater-park', 'paranoid'],
}

export const FOOTER = {
  blurb: STUDIO.tagline,
  columns: [
    { title: 'Records', links: [{ label: 'All records', to: '/albums' }, { label: 'Album index', to: '/albums?view=list' }, { label: 'Always spinning', to: '/#spinning' }] },
    { title: 'Site', links: [{ label: 'Metal Beasts, home', to: '/' }, { label: 'Style guide', to: '/styleguide' }] },
  ],
  legal: 'Metal Beasts is a personal page. The notes are the owner\u2019s; the records are theirs too.',
}
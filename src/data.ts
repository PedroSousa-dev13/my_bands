// Every string, album and note on the site lives here.
//
// COLLECTION: the fourteen records the owner picked from his playlist (2026-12-14).
// The `hook`, `story` and `takes` texts are factual stand-ins — the owner will
// replace them with his own words. Add real covers as files in public/images/
// and point the IMAGES entries at them.

/** All photography goes through this map. Swap the files in public/images/ or
 * point an entry at your own covers and sleeve photos. A record needs a cover;
 * the sleeve photo (`fold`) is optional. */
export const IMAGES = {
  'cover-master-of-puppets': '/images/cover-master-of-puppets.webp',
  'cover-painkiller': '/images/cover-painkiller.webp',
  'cover-symbolic': '/images/cover-symbolic.webp',
  'cover-hatebreeder': '/images/cover-hatebreeder.webp',
  'cover-violent-revolution': '/images/cover-violent-revolution.webp',
  'cover-ride-the-lightning': '/images/cover-ride-the-lightning.webp',
  'cover-powerslave': '/images/cover-powerslave.webp',
  'cover-vulgar-display-of-power': '/images/cover-vulgar-display-of-power.webp',
  'cover-rust-in-peace': '/images/cover-rust-in-peace.webp',
  'cover-fear-of-the-dark': '/images/cover-fear-of-the-dark.webp',
  'cover-keeper-of-the-seven-keys-ii': '/images/cover-keeper-of-the-seven-keys-ii.webp',
  'cover-krushers-of-the-world': '/images/cover-krushers-of-the-world.webp',
  'cover-the-sound-of-perseverance': '/images/cover-the-sound-of-perseverance.webp',
  'cover-88-xutos': '/images/cover-88-xutos.webp',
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
  fold?: ImageKey
  print: DiscPrint
}

export const ALBUMS: Album[] = [
  {
    slug: 'symbolic',
    title: 'Symbolic',
    artist: 'Death',
    year: 1993,
    label: 'Relativity',
    country: 'United States',
    genres: ['Progressive death metal'],
    hook: 'The last Death album with the two-guitar line-up — and their most melodic.',
    story: [
      'Recorded at Morrisound in Tampa with Jim Morris, Symbolic pushed the Schuldiner machine further into progressive territory without losing its teeth.',
      'The 2008 reissue brought it back into print, and it remains the record most listeners mean when they say Death.',
    ],
    takes: ['Where prog death got its passport.', 'Melody and menace in the same song.'],
    cover: 'cover-symbolic',
    print: { ink: '#e8e6df', place: 'top', veil: 'top' },
  },
  {
    slug: 'hatebreeder',
    title: 'Hatebreeder',
    artist: 'Children of Bodom',
    year: 1997,
    label: 'Spinefarm',
    country: 'Finland',
    genres: ['Melodic death metal'],
    hook: 'Finnish melodic death at full speed: neoclassical leads over a metal engine.',
    story: [
      'Hatebreeder made the Espoo band\u2019s formula obvious in the best way — dual leads borrowed from classical music, played at death metal tempo.',
      'The title track and Downfall are still the fastest things on this wall.',
    ],
    takes: ['Classical arpeggios at metal speed.', 'Finnish winter in audio form.'],
    cover: 'cover-hatebreeder',
    print: { ink: '#ffffff', place: 'bottom' },
  },
  {
    slug: 'painkiller',
    title: 'Painkiller',
    artist: 'Judas Priest',
    year: 1990,
    label: 'Columbia',
    country: 'United Kingdom',
    genres: ['Heavy metal'],
    hook: 'One man and a drum kit daring the rest of metal to keep up.',
    story: [
      'Painkiller was the band\u2019s answer to thrash: faster and more precise than anything they had done, with Scott Travis\u2019s debut on the drums rewriting the ceiling.',
      'Halford sings through it like the record is trying to shake him off — and never quite does.',
    ],
    takes: ['Heavy metal\u2019s most athletic record.', 'The drum intro that reset the bar.'],
    cover: 'cover-painkiller',
    print: { ink: '#f4f1ea', place: 'top', veil: 'top' },
  },
  {
    slug: 'violent-revolution',
    title: 'Violent Revolution',
    artist: 'Kreator',
    year: 2001,
    label: 'Steamhammer',
    country: 'Germany',
    genres: ['Thrash metal'],
    hook: 'The Essen band\u2019s comeback: thrash rebuilt with modern production and the old fury intact.',
    story: [
      'After years away from the boom they helped start, Kreator returned with Violent Revolution — the same teutonic aggression, re-cut for a new century.',
      'The title track runs past five minutes and earns every second of them.',
    ],
    takes: ['German thrash, second wind.', 'Proof thrash never left.'],
    cover: 'cover-violent-revolution',
    print: { ink: '#efefef', place: 'none' },
  },
  {
    slug: 'ride-the-lightning',
    title: 'Ride the Lightning',
    artist: 'Metallica',
    year: 1984,
    label: 'Megaforce',
    country: 'United States',
    genres: ['Thrash metal'],
    hook: 'The record that took thrash from the pit to the arena.',
    story: [
      'The second album stretched the first\u2019s speed into real songwriting: the title track, For Whom the Bell Tolls, Fade to Black — thrash with dynamics and an acoustic guitar in it.',
      'Ride the Lightning is the hinge between metal\u2019s underground and its biggest stage.',
    ],
    takes: ['Thrash learns to breathe.', 'The hinge album of the whole genre.'],
    cover: 'cover-ride-the-lightning',
    print: { ink: '#ffffff', place: 'top', veil: 'top' },
  },
  {
    slug: 'powerslave',
    title: 'Powerslave',
    artist: 'Iron Maiden',
    year: 1984,
    label: 'EMI',
    country: 'United Kingdom',
    genres: ['Heavy metal'],
    hook: 'The band at its most ambitious, closing with a thirteen-minute epic.',
    story: [
      'The fifth Maiden album is their imperial phase in one piece: twin guitars, Bruce Dickinson at full stretch, and Rime of the Ancient Mariner running over thirteen minutes to close it.',
      'Out of the Silent Planet and Rime both come from this record.',
    ],
    takes: ['The sound of the 1984 empire.', 'Thirteen minutes, no filler.'],
    cover: 'cover-powerslave',
    print: { ink: '#ffffff', place: 'top' },
  },
  {
    slug: 'vulgar-display-of-power',
    title: 'Vulgar Display of Power',
    artist: 'Pantera',
    year: 1992,
    label: 'Atco',
    country: 'United States',
    genres: ['Groove metal'],
    hook: 'Groove metal\u2019s declaration of independence, cut in the Abbott brothers\u2019 own studio.',
    story: [
      'After Cowboys from Hell proved the direction, Vulgar Display perfected it: riffs built to be felt in the chest, with Anselmo\u2019s bark on top.',
      'Walk, Mouth for War and This Love are the whole argument in twelve tracks.',
    ],
    takes: ['Built for loud rooms.', 'The blueprint of groove metal.'],
    cover: 'cover-vulgar-display-of-power',
    print: { ink: '#e8edf1', place: 'bottom', veil: 'bottom' },
  },
  {
    slug: 'rust-in-peace',
    title: 'Rust in Peace',
    artist: 'Megadeth',
    year: 1990,
    label: 'Capitol',
    country: 'United States',
    genres: ['Thrash metal'],
    hook: 'The most technically ambitious record in the big four.',
    story: [
      'Rust in Peace put the Mustaine–Friedman guitar pairing at full stretch: Hangar 18 and Holy Wars… The Punishment Due remain benchmarks of thrash technicality.',
      'Everything the band recorded afterwards was measured against this one.',
    ],
    takes: ['Thrash at its most technical.', 'Two guitarists, no wasted bar.'],
    cover: 'cover-rust-in-peace',
    print: { ink: '#ffffff', place: 'none' },
  },
  {
    slug: 'fear-of-the-dark',
    title: 'Fear of the Dark',
    artist: 'Iron Maiden',
    year: 1992,
    label: 'EMI',
    country: 'United Kingdom',
    genres: ['Heavy metal'],
    hook: 'The 90s Maiden: the title track\u2019s quiet-loud shape became their live signature.',
    story: [
      'Fear of the Dark traded some of Powerslave\u2019s sprint for atmosphere — and delivered the band\u2019s most-played song live.',
      'Fear Is the Key and Be Quick or Be Dead carry the rest of the weight.',
    ],
    takes: ['The quiet-loud template.', 'Their most-played song, for a reason.'],
    cover: 'cover-fear-of-the-dark',
    print: { ink: '#fff6e6', place: 'top', veil: 'top' },
  },
  {
    slug: 'keeper-of-the-seven-keys-ii',
    title: 'Keeper of the Seven Keys Part II',
    artist: 'Helloween',
    year: 1988,
    label: 'Noise',
    country: 'Germany',
    genres: ['Power metal'],
    hook: 'The album power metal has been quoting ever since.',
    story: [
      'If the first Keeper invented the sound, the second perfected it: Eagles Fly and I Want Out are power metal\u2019s template — melody over tempo, choirs over crunch.',
      'It was Kai Hansen\u2019s last Helloween record before he left to shape the genre from Gamma Ray.',
    ],
    takes: ['Power metal\u2019s rulebook.', 'Melody over everything.'],
    cover: 'cover-keeper-of-the-seven-keys-ii',
    print: { ink: '#f4e7cf', place: 'top', veil: 'top' },
  },
  {
    slug: 'master-of-puppets',
    title: 'Master of Puppets',
    artist: 'Metallica',
    year: 1986,
    label: 'Elektra',
    country: 'United States',
    genres: ['Thrash metal'],
    hook: 'Eight minutes of title track and a band that never looked back.',
    story: [
      'The third album made thrash architectural: the title track runs eight minutes without repeating a bar for effect, and Battery opens the record with an acoustic-to-thrash whiplash.',
      'Everything after it in the genre has to reckon with this one.',
    ],
    takes: ['Thrash as architecture.', 'The record every later record answers to.'],
    cover: 'cover-master-of-puppets',
    print: { ink: '#ffffff', place: 'none' },
  },
  {
    slug: 'krushers-of-the-world',
    title: 'Krushers of the World',
    artist: 'Kreator',
    year: 2025,
    label: 'Noise',
    country: 'Germany',
    genres: ['Thrash metal'],
    hook: 'Forty years in, the Essen band still swings first.',
    story: [
      'Krushers of the World is Kreator\u2019s newest — proof the band\u2019s late period is not a nostalgia act: the same teutonic attack, current production.',
      'The playlist holds four of its tracks: Blood of Our Blood, Barbarian, Tränenpalast and the title track.',
    ],
    takes: ['Forty years young.', 'The newest record on the wall.'],
    cover: 'cover-krushers-of-the-world',
    print: { ink: '#efefef', place: 'top' },
  },
  {
    slug: 'the-sound-of-perseverance',
    title: 'The Sound of Perseverance',
    artist: 'Death',
    year: 1998,
    label: 'Nuclear Blast',
    country: 'United States',
    genres: ['Progressive death metal'],
    hook: 'Death\u2019s last album — and their most complete statement.',
    story: [
      'Recorded with a revolved line-up and the clearest production the band ever had, The Sound of Perseverance closes Death\u2019s run with Spirit Crusher and Voice of the Soul.',
      'It was the last thing Chuck Schuldiner released before his death in 2001.',
    ],
    takes: ['Death\u2019s closing statement.', 'The last album, and the most complete.'],
    cover: 'cover-the-sound-of-perseverance',
    print: { ink: '#f4f1ea', place: 'bottom', veil: 'bottom' },
  },
  {
    slug: '88-xutos',
    title: '88',
    artist: 'Xutos & Pontapés',
    year: 1988,
    label: 'Valentim de Carvalho',
    country: 'Portugal',
    genres: ['Rock'],
    hook: 'The Portuguese chapter of the wall: the record that made Xutos a national band.',
    story: [
      '88 is the Xutos album that never left Portuguese radio — Contentores opens it, and the band\u2019s other playlist classic, O Homem do Leme, sits in the same run of records.',
      'The only non-metal record here, and it keeps its place.',
    ],
    takes: ['The Portuguese chapter.', 'Two playlist classics, one wall.'],
    cover: 'cover-88-xutos',
    print: { ink: '#fff4ec', place: 'bottom', veil: 'bottom' },
  },
]

export const findAlbum = (slug: string) => ALBUMS.find((a) => a.slug === slug)

/** The records on the home-page disc reel, in order. */
export const FEATURED = ['master-of-puppets', 'symbolic', 'rust-in-peace', 'painkiller', 'powerslave', 'hatebreeder', 'ride-the-lightning', 'vulgar-display-of-power', 'fear-of-the-dark', 'keeper-of-the-seven-keys-ii', 'krushers-of-the-world', 'the-sound-of-perseverance', 'violent-revolution', '88-xutos']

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
  picks: ['symbolic', 'painkiller', 'rust-in-peace', '88-xutos'],
}

export const FOOTER = {
  blurb: STUDIO.tagline,
  columns: [
    { title: 'Records', links: [{ label: 'All records', to: '/albums' }, { label: 'Album index', to: '/albums?view=list' }, { label: 'Always spinning', to: '/#spinning' }] },
    { title: 'Site', links: [{ label: 'Metal Beasts, home', to: '/' }, { label: 'Style guide', to: '/styleguide' }] },
  ],
  legal: 'Metal Beasts is a personal page. The notes are the owner\u2019s; the records are theirs too.',
}
import { ArrowRight, Plus } from 'lucide-react'
import { useState, type ReactNode } from 'react'

import { AlbumCard } from '../components/AlbumCard'
import { Button, IconButton, type ButtonVariant } from '../components/Button'
import { Chip } from '../components/Chip'
import { CreditsTable, Take } from '../components/Credits'
import { Disc } from '../components/Disc'
import { EmptyState } from '../components/EmptyState'
import { IndexMenu, Wordmark, navItemClass } from '../components/Header'
import { ALBUMS } from '../data'
import { creditRows } from '../components/DiscStage'
import { useDocumentTitle } from '../lib/useDocumentTitle'

// Keep in step with @theme in src/styles.css.
const COLOURS: { group: string; items: [string, string, string][] }[] = [
  {
    group: 'Paper',
    items: [
      ['paper', '#f1f1ef', 'Page'],
      ['paper-2', '#e8e8e5', 'Tiles, hover'],
      ['paper-3', '#dcdcd8', 'Pressed, tracks'],
      ['card', '#f8f8f6', 'Fields, menus'],
      ['line', '#d2d2ce', 'Hairlines'],
      ['rule', '#8c8c88', 'Credits rules'],
    ],
  },
  {
    group: 'Ink',
    items: [
      ['ink', '#141414', 'Text, primary fill'],
      ['ink-2', '#2e2e2c', 'Body copy, hover'],
      ['muted', '#4f4f4c', 'Secondary text'],
      ['faint', '#6a6a66', 'Labels, inactive nav'],
    ],
  },
  {
    group: 'Amber',
    items: [
      ['amber', '#d9962a', 'Fills, large type only'],
      ['amber-ink', '#8a5600', 'Small text on paper'],
      ['amber-wash', '#f4e7cf', 'Tints'],
    ],
  },
  {
    group: 'Disc and status',
    items: [
      ['chrome', '#c9cacc', 'Disc edge'],
      ['chrome-dark', '#8d8f93', 'Disc edge shade'],
      ['ok', '#1f6b3a', 'Success'],
      ['danger', '#b3261e', 'Errors'],
      ['danger-wash', '#f6dcd9', 'Error panels'],
    ],
  },
]

const TYPE: [string, string, string][] = [
  ['display', 'font-display text-display', 'Page titles, 42 to 84px'],
  ['headline', 'font-display text-headline', 'Section titles, 28 to 42px'],
  ['hero', 'font-display text-hero', 'Home record title, 32 to 37px'],
  ['quote', 'font-display text-quote', 'Personal takes, 21px'],
  ['credit', 'text-credit', 'Credits and meta, 12.5px'],
  ['label', 'text-label', 'Table labels, 11px'],
]

const RADII: [string, string][] = [
  ['xs', '2px'],
  ['sm', '6px'],
  ['md', '10px'],
  ['lg', '16px'],
  ['full', 'round'],
]
const SHADOWS = ['card', 'float', 'disc', 'focus']
const SPACE = [1, 2, 3, 4, 6, 8, 12, 16, 24]
const MOTION: [string, string, string][] = [
  ['ease-out-soft', 'cubic-bezier(0.22, 1, 0.36, 1)', 'Entrances, drawers'],
  ['ease-reel', 'cubic-bezier(0.65, 0, 0.35, 1)', 'The disc reel'],
  ['duration-fast', '150ms', 'Hover, press'],
  ['duration-base', '300ms', 'Fades, bars'],
  ['duration-slow', '900ms', 'Disc moves, card tilt'],
  ['spin-slow', '40s linear infinite', 'The centre disc'],
]

function Block({ title, children, note }: { title: string; children: ReactNode; note?: string }) {
  return (
    <section className="border-t border-ink pt-4 pb-14" aria-label={title}>
      <h2 className="font-display text-headline">{title}</h2>
      {note && <p className="mt-2 max-w-2xl text-[0.86rem] text-muted">{note}</p>}
      <div className="mt-6">{children}</div>
    </section>
  )
}
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 border-b border-line py-4 md:grid-cols-[10rem_1fr] md:items-center">
      <p className="text-label text-muted">{label}</p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

const STATES = ['default', 'hover', 'focus', 'pressed', 'disabled', 'loading'] as const

export function Styleguide() {
  useDocumentTitle('Style guide')
  const [replay, setReplay] = useState(0)
  const album = ALBUMS[0]

  return (
    <div className="mx-auto max-w-[90rem] px-4 pt-12 md:px-6 md:pt-16">
      <p className="text-label text-muted">Design system</p>
      <h1 className="mt-2 font-display text-display">Style guide</h1>
      <p className="mt-4 max-w-xl text-[0.95rem] text-muted">
        Every token and component on the site, drawn by the real components. Tokens live under <code className="text-ink">@theme</code> in <code className="text-ink">src/styles.css</code>. Hover, focus and pressed states are pinned with <code className="text-ink">data-force</code>.
      </p>

      <div className="mt-12">
        <Block title="Colour" note="Reference greys are kept; text-bearing tokens were darkened to pass WCAG AA on paper. Amber is a fill and display colour; small amber text uses amber-ink.">
          <div className="grid gap-8 md:grid-cols-2">
            {COLOURS.map((g) => (
              <div key={g.group}>
                <h3 className="mb-3 text-[0.9rem] font-medium">{g.group}</h3>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {g.items.map(([name, hex, use]) => (
                    <li key={name}>
                      <div className="h-16 rounded-sm border border-line" style={{ background: hex }} />
                      <p className="mt-1.5 text-[0.82rem] font-medium">{name}</p>
                      <p className="text-[0.76rem] text-muted tabular-nums">{hex}</p>
                      <p className="text-[0.76rem] text-faint">{use}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Type" note="Bodoni Moda (display serif, optical size 22), Inter Tight (text) and Archivo condensed (disc print).">
          {TYPE.map(([name, cls, note]) => (
            <Row key={name} label={name}>
              <span className={cls}>Master of Puppets</span>
              <span className="text-[0.76rem] text-faint">{note}</span>
            </Row>
          ))}
          <Row label="print">
            <span className="disc-print text-[2rem] leading-none font-extrabold italic">Reign in Blood</span>
            <span className="text-[0.76rem] text-faint">Archivo 75% width, 850 italic, on discs and sleeves</span>
          </Row>
          <Row label="body">
            <p className="max-w-xl text-[0.95rem] leading-relaxed text-ink-2">Recorded in a couple of days between tour dates, Paranoid is the blueprint: down-tuned riffs, solos that wail instead of shred, and lyrics about loss.</p>
          </Row>
        </Block>

        <Block title="Spacing, radii, shadows">
          <Row label="spacing (×4px)">
            {SPACE.map((s) => (
              <div key={s} className="flex flex-col items-center gap-1">
                <div className="bg-ink" style={{ width: s * 4, height: s * 4 }} />
                <span className="text-[0.72rem] text-muted tabular-nums">{s * 4}</span>
              </div>
            ))}
          </Row>
          <Row label="radii">
            {RADII.map(([n, v]) => (
              <div key={n} className="flex flex-col items-center gap-1">
                <div className={n === 'full' ? 'round size-16 rounded-full border border-ink bg-card' : 'size-16 border border-ink bg-card'} style={n === 'full' ? undefined : { borderRadius: v }} />
                <span className="text-[0.72rem] text-muted">
                  {n} {v}
                </span>
              </div>
            ))}
          </Row>
          <Row label="shadows">
            {SHADOWS.map((s) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <div className="size-20 rounded-md bg-card" style={{ boxShadow: `var(--shadow-${s})` }} />
                <span className="text-[0.72rem] text-muted">{s}</span>
              </div>
            ))}
          </Row>
        </Block>

        <Block title="Motion" note="Every non-essential animation stops under prefers-reduced-motion.">
          {MOTION.map(([n, v, use]) => (
            <Row key={n} label={n}>
              <code className="text-[0.82rem]">{v}</code>
              <span className="text-[0.76rem] text-faint">{use}</span>
            </Row>
          ))}
          <Row label="preview">
            <div key={replay} className="flex items-center gap-6">
              <div className="size-12 animate-rise rounded-md bg-ink" />
              <div className="size-12 animate-fade rounded-md bg-amber" />
              <div className="w-16 [perspective:600px]">
                <Disc album={ALBUMS[2]} spin depth={3} className="[transform:rotateX(30deg)_rotateY(-20deg)]" />
              </div>
            </div>
            <Button size="sm" variant="secondary" onClick={() => setReplay((r) => r + 1)}>
              Replay
            </Button>
          </Row>
        </Block>

        <Block title="Buttons">
          {(['primary', 'secondary', 'ghost', 'inverse'] as ButtonVariant[]).map((v) => (
            <Row key={v} label={v}>
              <div className={v === 'inverse' ? 'flex flex-wrap gap-3 rounded-md bg-ink p-3' : 'flex flex-wrap gap-3'}>
                {STATES.map((s) => (
                  <Button key={s} variant={v} size="sm" force={s === 'hover' || s === 'focus' || s === 'pressed' ? s : undefined} disabled={s === 'disabled'} loading={s === 'loading'}>
                    {s === 'default' ? 'Button' : s[0].toUpperCase() + s.slice(1)}
                  </Button>
                ))}
              </div>
            </Row>
          ))}
          <Row label="sizes and icons">
            <Button size="sm">Small</Button>
            <Button>Medium</Button>
            <Button size="lg" iconRight={<ArrowRight className="size-4" aria-hidden />}>
              Large
            </Button>
            <Button variant="secondary" icon={<Plus className="size-4" aria-hidden />}>
              With icon
            </Button>
          </Row>
          <Row label="icon button">
            {(['default', 'hover', 'focus', 'pressed', 'disabled'] as const).map((s) => (
              <IconButton key={s} label={`Action, ${s}`} force={s === 'default' || s === 'disabled' ? undefined : s} disabled={s === 'disabled'}>
                <Plus className="size-4" aria-hidden />
              </IconButton>
            ))}
            <IconButton label="Action, ink" tone="ink">
              <Plus className="size-4" aria-hidden />
            </IconButton>
          </Row>
        </Block>

        <Block title="Navigation">
          <Row label="nav items">
            <Wordmark />
            <span className={navItemClass(true)}>Active</span>
            <span className={navItemClass(false)}>Inactive</span>
            <span className={navItemClass(false)} data-force="hover">
              Hover
            </span>
            <span className={navItemClass(false)} data-force="focus">
              Focus
            </span>
          </Row>
          <Row label="index menu">
            <div className="h-80">
              <IndexMenu force="open" />
            </div>
            <IndexMenu force="hover" />
            <IndexMenu force="focus" />
          </Row>
        </Block>

        <Block title="Filters">
          <Row label="chip">
            <Chip>Default</Chip>
            <Chip pressed count={4}>
              Pressed
            </Chip>
            <Chip force="hover">Hover</Chip>
            <Chip force="focus">Focus</Chip>
            <Chip force="pressed">Active</Chip>
            <Chip disabled>Disabled</Chip>
          </Row>
        </Block>

        <Block title="Record">
          <Row label="credits table">
            <CreditsTable rows={creditRows(album)} className="w-72" />
          </Row>
          <Row label="personal take">
            <Take text="Eight minutes, no filler." className="w-64" />
            <Take text="The lesson every thrash record after it had to learn." size="lg" className="w-full max-w-96" />
          </Row>
          <Row label="disc">
            {ALBUMS.slice(0, 4).map((a) => (
              <div key={a.slug} className="w-36 [perspective:1000px]">
                <Disc album={a} depth={5} className="[transform:rotateZ(-10deg)_rotateX(34deg)_rotateY(-22deg)]" />
              </div>
            ))}
            <div className="w-36">
              <Disc album={ALBUMS[4]} spin />
            </div>
          </Row>
          <div className="grid grid-cols-2 gap-5 py-6 md:grid-cols-4">
            <AlbumCard album={ALBUMS[1]} />
            <AlbumCard album={ALBUMS[3]} force="hover" />
            <AlbumCard album={ALBUMS[5]} force="focus" />
          </div>
        </Block>

        <Block title="Feedback">
          <Row label="loading">
            <div className="flex w-64 flex-col gap-2">
              <div className="skeleton h-4 w-3/4 rounded-xs" />
              <div className="skeleton h-4 w-1/2 rounded-xs" />
              <div className="skeleton aspect-square w-full rounded-md" />
            </div>
          </Row>
          <EmptyState title="No records match" body="The empty state, used by filters." action={<Button size="sm" variant="secondary">Clear filters</Button>} className="my-6" />
        </Block>
      </div>
    </div>
  )
}
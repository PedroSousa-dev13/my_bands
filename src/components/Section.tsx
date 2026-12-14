import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { cx } from '../lib/cx'

/** A page section with a serif title on a rule and an optional link at the right. */
export function Section({ title, link, children, className, id }: { title: string; link?: { label: string; to: string }; children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cx('mx-auto max-w-[90rem] px-4 md:px-6', className)} aria-labelledby={id ? `${id}-title` : undefined}>
      <div className="mb-8 flex items-end justify-between gap-4 border-b border-rule pb-2">
        <h2 id={id ? `${id}-title` : undefined} className="font-display text-headline">
          {title}
        </h2>
        {link && (
          <Link to={link.to} className="link inline-flex min-h-10 items-center text-credit">
            {link.label}
          </Link>
        )}
      </div>
      {children}
    </section>
  )
}

/** Page masthead: a big serif title, a short intro and optional actions. */
export function PageHead({ title, intro, children }: { title: string; intro?: ReactNode; children?: ReactNode }) {
  return (
    <header className="mx-auto max-w-[90rem] px-4 pt-12 pb-8 md:px-6 md:pt-16">
      <h1 className="font-display text-display">{title}</h1>
      {intro && <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted">{intro}</p>}
      {children}
    </header>
  )
}

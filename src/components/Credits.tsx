import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/** The ruled credits table under a title: small label left, value right. */
export function CreditsTable({ rows, className }: { rows: { label: string; value: ReactNode[] }[]; className?: string }) {
  return (
    <dl className={cx('text-credit', className)}>
      {rows.map((r) => (
        <div key={r.label} className="flex items-start justify-between gap-6 border-t border-rule py-[0.3rem]">
          <dt className="pt-[0.2rem] text-label text-muted">{r.label}</dt>
          <dd className="text-right">
            {r.value.map((v, i) => (
              <span key={i} className="block">
                {v}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** A short personal take on a record, in the display serif. */
export function Take({ text, size = 'md', className }: { text: string; size?: 'md' | 'lg'; className?: string }) {
  return (
    <figure className={cx('flex flex-col items-center text-center', className)}>
      <blockquote className={cx('font-display', size === 'lg' ? 'text-headline' : 'text-quote')}>
        <p>&ldquo;{text}&rdquo;</p>
      </blockquote>
    </figure>
  )
}
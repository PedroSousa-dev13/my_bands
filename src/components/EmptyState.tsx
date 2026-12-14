import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function EmptyState({ title, body, action, className }: { title: string; body?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cx('flex flex-col items-center gap-3 border-y border-line px-6 py-16 text-center', className)}>
      <p className="font-display text-headline">{title}</p>
      {body && <p className="max-w-sm text-[0.9rem] text-muted">{body}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}

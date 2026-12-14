import type { ComponentProps } from 'react'

import { cx } from '../lib/cx'
import type { Force } from './Button'

/** A pill toggle for filters. `pressed` drives aria-pressed and the ink fill. */
export function Chip({ pressed, count, force, className, children, ...rest }: { pressed?: boolean; count?: number; force?: Force } & ComponentProps<'button'>) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      data-force={force}
      className={cx(
        'round inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-[0.8rem] transition-[background-color,border-color,color,transform] duration-(--duration-fast) active:scale-[0.97] data-[force=pressed]:scale-[0.97] disabled:pointer-events-none disabled:opacity-40',
        pressed ? 'border-ink bg-ink text-paper' : 'border-line bg-transparent text-ink hover:border-ink data-[force=hover]:border-ink',
        className,
      )}
      {...rest}
    >
      {children}
      {count !== undefined && <span className={cx('tabular-nums', pressed ? 'text-paper/70' : 'text-faint')}>{count}</span>}
    </button>
  )
}

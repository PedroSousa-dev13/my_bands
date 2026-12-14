import { LoaderCircle } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router'

import { cx } from '../lib/cx'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'inverse'
export type ButtonSize = 'sm' | 'md' | 'lg'
/** Pins a state for the style guide. */
export type Force = 'hover' | 'focus' | 'pressed'

const base =
  'relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-sm font-medium tracking-[-0.005em] transition-[background-color,border-color,color,transform,box-shadow] duration-(--duration-fast) ease-(--ease-out-soft) active:scale-[0.98] data-[force=pressed]:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-paper hover:bg-ink-2 data-[force=hover]:bg-ink-2 active:bg-black data-[force=pressed]:bg-black',
  secondary:
    'border border-ink bg-transparent text-ink hover:bg-ink hover:text-paper data-[force=hover]:bg-ink data-[force=hover]:text-paper active:bg-ink-2 active:text-paper data-[force=pressed]:bg-ink-2 data-[force=pressed]:text-paper',
  ghost:
    'text-ink underline decoration-1 underline-offset-[0.25em] hover:decoration-2 data-[force=hover]:decoration-2 active:text-ink-2 data-[force=pressed]:text-ink-2',
  inverse: 'bg-paper text-ink hover:bg-paper-3 data-[force=hover]:bg-paper-3 active:bg-paper-2 data-[force=pressed]:bg-paper-2',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 min-w-10 px-4 text-[0.84rem]',
  md: 'h-11 px-5 text-[0.9rem]',
  lg: 'h-13 px-7 text-[0.98rem]',
}

type Common = {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  force?: Force
  icon?: ReactNode
  iconRight?: ReactNode
  block?: boolean
  className?: string
  children?: ReactNode
}

type AsButton = Common & Omit<ComponentProps<'button'>, keyof Common> & { to?: undefined; href?: undefined }
type AsLink = Common & { to: string; href?: undefined; onClick?: () => void; 'aria-label'?: string }
type AsAnchor = Common & { href: string; to?: undefined; download?: string; target?: string; rel?: string; 'aria-label'?: string }

export type ButtonProps = AsButton | AsLink | AsAnchor

export function buttonClass({ variant = 'primary', size = 'md', block, className }: Pick<Common, 'variant' | 'size' | 'block' | 'className'>) {
  return cx(base, variants[variant], variant === 'ghost' ? 'h-auto min-h-10 px-0' : sizes[size], variant === 'ghost' && 'text-[0.9rem]', block ? 'w-full min-w-0' : 'shrink-0', className)
}

export function Button(props: ButtonProps) {
  const { variant, size, loading, force, icon, iconRight, block, className, children, ...rest } = props
  const cls = buttonClass({ variant, size, block, className })
  const inner = (
    <>
      {loading ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : icon}
      <span>{children}</span>
      {!loading && iconRight}
    </>
  )
  if ('to' in rest && rest.to !== undefined) {
    const { to, ...linkRest } = rest as AsLink
    return (
      <Link to={to} className={cls} data-force={force} {...linkRest}>
        {inner}
      </Link>
    )
  }
  if ('href' in rest && rest.href !== undefined) {
    return (
      <a className={cls} data-force={force} {...(rest as AsAnchor)}>
        {inner}
      </a>
    )
  }
  const b = rest as ComponentProps<'button'>
  return (
    <button type="button" className={cls} data-force={force} aria-busy={loading || undefined} {...b} disabled={b.disabled || loading}>
      {inner}
    </button>
  )
}

/** Square icon-only button. `label` is the accessible name. */
export function IconButton({
  label,
  children,
  className,
  force,
  tone = 'plain',
  ...rest
}: { label: string; force?: Force; tone?: 'plain' | 'ink' } & ComponentProps<'button'>) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      data-force={force}
      className={cx(
        'inline-flex size-10 shrink-0 items-center justify-center rounded-sm transition-[background-color,color,transform] duration-(--duration-fast) active:scale-95 data-[force=pressed]:scale-95 disabled:pointer-events-none disabled:opacity-40',
        tone === 'ink'
          ? 'bg-ink text-paper hover:bg-ink-2 data-[force=hover]:bg-ink-2'
          : 'text-ink hover:bg-paper-2 data-[force=hover]:bg-paper-2 active:bg-paper-3',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

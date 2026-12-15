import type { Stat } from '../../domain/timeline'

/** The strip of plain figures below the ruler. */
export function StatsStrip({ title, stats }: { title: string; stats: Stat[] }) {
  return (
    <div className="mt-14 border-t border-ink pt-8">
      <h3 className="font-display text-[1.35rem] leading-tight">{title}</h3>
      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-sm border border-line bg-card p-3">
            <dt className="text-label text-muted">{s.label}</dt>
            <dd className="mt-1 font-display text-[1.7rem] leading-none tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
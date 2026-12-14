import { Link } from 'react-router'

import { FOOTER, STUDIO } from '../data'
import { Wordmark } from './Header'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-4 py-12 md:grid-cols-[1.3fr_repeat(2,0.6fr)] md:px-6">
        <div className="flex flex-col gap-3">
          <Link to="/" className="inline-flex min-h-10 w-fit items-center" aria-label={`${STUDIO.name}, home`}>
            <Wordmark className="text-[1.6rem]" />
          </Link>
          <p className="max-w-xs text-[0.84rem] leading-relaxed text-muted">{FOOTER.blurb}</p>
          <a href={`mailto:${STUDIO.email}`} className="link inline-flex min-h-10 w-fit items-center text-[0.86rem]">
            {STUDIO.email}
          </a>
        </div>
        {FOOTER.columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="text-label text-faint">{c.title}</h2>
            <ul className="mt-2">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="inline-flex min-h-10 items-center text-[0.86rem] hover:underline hover:underline-offset-4">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto flex max-w-[90rem] flex-col gap-2 border-t border-line px-4 py-5 text-[0.76rem] text-faint md:flex-row md:items-center md:justify-between md:px-6">
        <p>{FOOTER.legal}</p>
        <p>A personal page, hosted as plain files.</p>
      </div>
    </footer>
  )
}
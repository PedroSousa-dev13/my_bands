import { Link } from 'react-router'

import { FOOTER } from '../data'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-4 py-12 md:grid-cols-2 md:px-6">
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
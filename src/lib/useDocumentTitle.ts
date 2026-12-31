import { useEffect } from 'react'

import { STUDIO } from '../data'

/** Sets the tab title, studio name last; no title means the home page. */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${STUDIO.name}` : `${STUDIO.name} — the records that raised me`
  }, [title])
}

import { ExternalLink } from 'lucide-react'
import type { MouseEvent } from 'react'
import { findLinks, linkAt, openLink, shortLink } from './links'

/** Text, in dem Weblinks anklickbar sind (öffnen im Browser, ohne den Klick weiterzureichen – z. B. an die Karte). */
export function LinkedText({ text }: { text: string }): React.JSX.Element {
  const links = findLinks(text)
  if (links.length === 0) return <>{text}</>
  const parts: React.ReactNode[] = []
  let at = 0
  for (const link of links) {
    if (link.start > at) parts.push(text.slice(at, link.start))
    parts.push(
      <a
        key={link.start}
        className="text-link"
        href={link.href}
        title={`${link.href} – im Browser öffnen`}
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          openLink(link.href)
        }}
      >
        {link.text}
      </a>
    )
    at = link.end
  }
  if (at < text.length) parts.push(text.slice(at))
  return <>{parts}</>
}

/** Alle Links aus einem Text als Knöpfe, die sie im Browser öffnen (jede Adresse einmal) – z. B. unter einem Textfeld */
export function LinkButtons({ text, label }: { text: string; label: string }): React.JSX.Element | null {
  const links = findLinks(text).filter((l, i, all) => all.findIndex((x) => x.href === l.href) === i)
  if (links.length === 0) return null
  return (
    <div className="td-links" aria-label={label}>
      {links.map((l) => (
        <button
          key={l.href}
          type="button"
          className="chip td-link"
          title={`${l.href} – im Browser öffnen`}
          onClick={() => openLink(l.href)}
        >
          <ExternalLink size={13} />
          <span>{shortLink(l.href)}</span>
        </button>
      ))}
    </div>
  )
}

/** Für Textfelder: Strg+Klick auf einen Link im Text öffnet ihn im Browser – wie im Editor der Artikel */
export function openLinkOnCtrlClick(e: MouseEvent<HTMLTextAreaElement>): void {
  if (!e.ctrlKey && !e.metaKey) return
  const link = linkAt(e.currentTarget.value, e.currentTarget.selectionStart)
  if (link) {
    e.preventDefault()
    openLink(link.href)
  }
}

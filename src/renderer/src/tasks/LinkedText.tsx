import { findLinks, openLink } from './links'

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

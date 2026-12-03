// Weblinks in Notizen erkennen und im Browser öffnen. Der Hauptprozess gibt nur http(s)- und
// mailto-Adressen an den Standardbrowser weiter (setWindowOpenHandler in src/main/index.ts).

export interface FoundLink {
  /** Stelle im Text */
  start: number
  end: number
  /** So, wie er im Text steht */
  text: string
  /** Zum Öffnen („www.…“ bekommt https://) */
  href: string
}

const LINK = /(?:https?:\/\/|\bwww\.)[^\s<>"„“”]+/gi
/** Satzzeichen am Ende gehören zum Satz, nicht zum Link */
const TRAILING = '.,;:!?\'"‚‘’]}'

const count = (s: string, c: string): number => s.split(c).length - 1

export function findLinks(text: string): FoundLink[] {
  const found: FoundLink[] = []
  for (const m of text.matchAll(LINK)) {
    let raw = m[0]
    for (;;) {
      const last = raw[raw.length - 1]
      if (TRAILING.includes(last)) raw = raw.slice(0, -1)
      // Schließende Klammer nur, wenn sie im Link auch geöffnet wurde (…/wiki/Foo_(Bar))
      else if (last === ')' && count(raw, '(') < count(raw, ')')) raw = raw.slice(0, -1)
      else break
    }
    // „https://“ oder „www.“ ohne Adresse dahinter ist kein Link
    if (raw.replace(/^(?:https?:\/\/|www\.)/i, '').replace(/\W/g, '').length < 2) continue
    const start = m.index ?? 0
    found.push({ start, end: start + raw.length, text: raw, href: /^www\./i.test(raw) ? `https://${raw}` : raw })
  }
  return found
}

/** Der Link an dieser Stelle im Text (z. B. dort, wo der Cursor steht) */
export function linkAt(text: string, pos: number): FoundLink | undefined {
  return findLinks(text).find((l) => pos >= l.start && pos <= l.end)
}

/** Kurz für Knöpfe: ohne https://, höchstens 60 Zeichen */
export function shortLink(href: string): string {
  const s = href.replace(/^https?:\/\//i, '').replace(/\/$/, '')
  return s.length > 60 ? `${s.slice(0, 59)}…` : s
}

export function openLink(href: string): void {
  window.open(href, '_blank')
}

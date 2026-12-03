import { describe, expect, it } from 'vitest'
import { findLinks, linkAt, shortLink } from '../src/renderer/src/tasks/links'

const hrefs = (text: string) => findLinks(text).map((l) => l.href)

describe('Links in Notizen', () => {
  it('findet http(s)- und www-Adressen, auch mitten im Text', () => {
    expect(hrefs('Ticket: https://helpdesk.firma.example/ticket/4711 bitte prüfen')).toEqual([
      'https://helpdesk.firma.example/ticket/4711'
    ])
    expect(hrefs('Handbuch unter www.hersteller.example/support und http://10.0.0.5:8080/admin')).toEqual([
      'https://www.hersteller.example/support',
      'http://10.0.0.5:8080/admin'
    ])
    expect(hrefs('Suche: https://example.com/suche?q=drucker&seite=2#treffer')).toEqual([
      'https://example.com/suche?q=drucker&seite=2#treffer'
    ])
  })

  it('lässt Satzzeichen am Ende weg, behält aber Klammern im Link', () => {
    expect(hrefs('Siehe https://example.com/anleitung.')).toEqual(['https://example.com/anleitung'])
    expect(hrefs('(siehe https://example.com/a), danach www.example.org!')).toEqual([
      'https://example.com/a',
      'https://www.example.org'
    ])
    expect(hrefs('https://de.wikipedia.org/wiki/Drucker_(Gerät)')).toEqual(['https://de.wikipedia.org/wiki/Drucker_(Gerät)'])
    expect(hrefs('„https://example.com/zitat“')).toEqual(['https://example.com/zitat'])
  })

  it('erkennt keine halben Adressen und keine anderen Protokolle', () => {
    expect(hrefs('nur https:// oder www. allein')).toEqual([])
    expect(hrefs('Laufwerk \\\\server\\freigabe und file:///C:/Temp')).toEqual([])
    expect(hrefs('E-Mail an it@firma.example')).toEqual([])
  })

  it('findet den Link an der Cursorposition und kürzt ihn für Knöpfe', () => {
    const text = 'Vorher www.a.example dann https://b.example/x'
    expect(linkAt(text, 10)?.href).toBe('https://www.a.example')
    expect(linkAt(text, 3)).toBeUndefined()
    expect(linkAt(text, text.length)?.href).toBe('https://b.example/x')
    expect(shortLink('https://helpdesk.firma.example/')).toBe('helpdesk.firma.example')
    expect(shortLink(`https://example.com/${'a'.repeat(80)}`)).toHaveLength(60)
  })
})

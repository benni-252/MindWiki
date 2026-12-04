import { useCallback } from 'react'
import { WIKI } from '../features'
import { useWiki } from '../store'
import { Modal } from './Modal'

/** [Taste, Bedeutung, nur mit Mind Map]; ohne Bedeutung: Zwischenüberschrift */
const ALL_SHORTCUTS: [string, string, boolean?][] = [
  ['Mind Map', '', true],
  ['Tab', 'Unterartikel anlegen', true],
  ['Enter', 'Artikel daneben anlegen', true],
  ['Strg+Enter', 'Artikel öffnen', true],
  ['F2 / Doppelklick', 'Umbenennen', true],
  ['Entf', 'In den Papierkorb', true],
  ['Leertaste', 'Ast ein-/ausklappen', true],
  ['Pfeiltasten', 'Zwischen Artikeln wechseln', true],
  ['Alt+↑ / Alt+↓', 'Reihenfolge ändern', true],
  ['Ziehen auf anderen Artikel', 'Umhängen', true],
  ['Ziehen ins Freie', 'Frei platzieren (Unterartikel wandern mit)', true],
  ['Esc', 'Artikel schließen', true],
  ['Aufgaben', ''],
  ['Strg+1 / Strg+2', 'Mind Map / Aufgaben', true],
  ['Strg+F', 'Aufgaben filtern'],
  ['Enter / Leertaste', 'Ausgewählte Karte öffnen'],
  ['Rechtsklick / Umschalt+F10', 'Kontextmenü: Status, Fälligkeit, Zuweisen, Datei anhängen, Löschen'],
  ['Entf', 'Ausgewählte Karte löschen'],
  ['h / m / n im Datumsfeld', 'Heute / morgen / Freitag nächste Woche'],
  ['Strg+Enter', 'Kommentar senden, Lösung oder Begründung bestätigen'],
  ['Strg+Klick in Notizen, Lösung oder Begründung', 'Link im Browser öffnen'],
  ['Ziehen einer Karte', 'In anderen Bucket / andere Spalte (nach „Erledigt“: abgehakt)'],
  ['Datei auf eine Karte ziehen', 'An die Aufgabe anhängen'],
  ['Allgemein', ''],
  ['Strg+K', 'Suchen', true],
  ['Strg+Umschalt+H', 'Letzte Änderungen', true],
  ['Strg+S', 'Sofort speichern (sonst automatisch)'],
  ['Strg+P', 'Ausgewählten Artikel als PDF exportieren', true],
  ['Strg+L', 'Querverweise ein/aus', true],
  ['Strg+0', 'Ganze Mind Map zeigen', true],
  ['Strg+N / Strg+O', 'Neue Datei / Datei öffnen'],
  ['Strg+Umschalt+S', 'Sicherung erstellen'],
  ['Editor', '', true],
  ['[[', 'Anderen Artikel verlinken', true],
  ['Strg+V', 'Text oder Bild (Screenshot) einfügen', true],
  ['Strg+B / I / U', 'Fett / Kursiv / Unterstrichen', true],
  ['Strg+Klick', 'Weblink öffnen', true]
]
const SHORTCUTS = ALL_SHORTCUTS.filter(([, , wikiOnly]) => WIKI || !wikiOnly)

export function ShortcutsDialog(): React.JSX.Element {
  const close = useCallback(() => useWiki.getState().setDialog(null), [])
  return (
    <Modal title="Tastaturkürzel" onClose={close}>
      <table className="shortcuts">
        <tbody>
          {SHORTCUTS.map(([key, text]) =>
            text ? (
              <tr key={`${key}|${text}`}>
                <td>
                  <kbd>{key}</kbd>
                </td>
                <td>{text}</td>
              </tr>
            ) : (
              <tr key={key} className="group">
                <th colSpan={2}>{key}</th>
              </tr>
            )
          )}
        </tbody>
      </table>
    </Modal>
  )
}

export function AboutDialog(): React.JSX.Element {
  const close = useCallback(() => useWiki.getState().setDialog(null), [])
  const dbInfo = useWiki((s) => s.dbInfo)
  return (
    <Modal title="Über MindTodo" onClose={close}>
      <p>
        <strong>MindTodo {__APP_VERSION__}</strong> – Aufgaben fürs Team wie im Planner: Buckets, Karten, Checklisten,
        Kommentare und Anhänge in einer gemeinsamen Datei{WIKI ? ', dazu ein Wiki als Mind Map' : ''}.
      </p>
      <p className="muted small">Alle Daten liegen in einer einzigen Datei auf diesem Rechner:</p>
      <p className="path">{dbInfo?.path}</p>
      <p className="muted small">
        Beim Start wird höchstens einmal täglich automatisch eine Sicherung im Unterordner „Sicherungen“ angelegt (die
        letzten 5 bleiben erhalten).
      </p>
    </Modal>
  )
}

import { app } from 'electron'
import fs from 'node:fs'
import path from 'node:path'

interface Settings {
  lastDbPath?: string
  /** Zuletzt angemeldeter Benutzer (zum Vorausfüllen der Anmeldung) */
  lastUser?: string
  /** Gemerkte Proxy-Anmeldungen je „host:port“; Passwort verschlüsselt (safeStorage, Base64) */
  proxyLogins?: Record<string, { username: string; password: string }>
}

const file = (): string => path.join(app.getPath('userData'), 'settings.json')

export function loadSettings(): Settings {
  try {
    return JSON.parse(fs.readFileSync(file(), 'utf8')) as Settings
  } catch {
    return {}
  }
}

export function saveSettings(patch: Partial<Settings>): void {
  const next = { ...loadSettings(), ...patch }
  fs.mkdirSync(path.dirname(file()), { recursive: true })
  fs.writeFileSync(file(), JSON.stringify(next, null, 2), 'utf8')
}

/**
 * Ordner für die Dateien in „Dokumente“: „MindTodo“ – wer schon mit MindWiki gearbeitet hat, behält den
 * bisherigen Ordner „MindWiki“ mit seinen Dateien. MINDWIKI_DOCUMENTS ersetzt „Dokumente“ in automatischen Tests.
 */
function legacyFolder(): string | null {
  const folder = path.join(process.env.MINDWIKI_DOCUMENTS || app.getPath('documents'), 'MindWiki')
  return fs.existsSync(folder) ? folder : null
}

function dataFolder(): string {
  return legacyFolder() ?? path.join(process.env.MINDWIKI_DOCUMENTS || app.getPath('documents'), 'MindTodo')
}

export function defaultDbPath(): string {
  return path.join(dataFolder(), legacyFolder() ? 'Wiki.db' : 'Aufgaben.db')
}

export function sampleDbPath(): string {
  return path.join(dataFolder(), legacyFolder() ? 'Beispiel-Wiki.db' : 'Beispiel.db')
}

import type { MenuAction } from '../../shared/types'
import { errorMessage, flushPending, wiki } from './api'
import { WIKI } from './features'
import { useWiki } from './store'

/** Aktionen, die es nur mit eingeblendeter Mind Map gibt (sonst passiert nichts, auch nicht per Tastenkürzel) */
const WIKI_ACTIONS = new Set<MenuAction>([
  'search',
  'trash',
  'outages',
  'changes',
  'approvals',
  'export-pdf',
  'auto-layout',
  'toggle-links',
  'fit',
  'show-map'
])

/** Nur Admin: Sicherung anlegen, dann alle Mind-Map-Daten aus der Datei löschen (die Aufgaben bleiben). */
async function purgeWikiData(): Promise<void> {
  const s = useWiki.getState()
  if (!s.can('admin')) {
    if (s.session) s.toast('Nur der Admin kann die Mind-Map-Daten löschen.', 'error')
    return
  }
  if (!s.dbInfo?.hasWikiData) {
    s.toast('In dieser Datei gibt es keine Mind-Map-Daten mehr.')
    return
  }
  const ok = await s.confirm({
    title: 'Mind-Map-Daten löschen?',
    message:
      'Alle Artikel der früheren Mind Map – mit Abläufen, Steckbriefen, Anhängen, Bildern, Verlauf und Papierkorb – werden ' +
      'endgültig aus der Datei gelöscht. Die Aufgaben bleiben vollständig erhalten, nur ihre Verknüpfung zu Artikeln fällt weg. ' +
      'Vorher wird eine Sicherung im Ordner „Sicherungen“ neben der Datei angelegt. ' +
      'Wer die Datei noch mit MindWiki öffnet, sieht danach eine leere Mind Map.',
    confirmLabel: 'Endgültig löschen',
    danger: true
  })
  if (!ok) return
  await flushPending()
  const result = await wiki.purgeWikiData()
  await useWiki.getState().loadAll()
  s.toast(`Mind-Map-Daten gelöscht (${result.articles} Artikel). Sicherung: ${result.backup}`)
}

/** Menü- und Knopfaktionen, die nicht an einen einzelnen Artikel gebunden sind. */
export async function runAction(action: MenuAction): Promise<void> {
  const s = useWiki.getState()
  if (!WIKI && WIKI_ACTIONS.has(action)) return
  try {
    switch (action) {
      case 'new-db':
      case 'open-db':
      case 'sample-db': {
        if (!(await s.confirmLeave('wiki'))) break
        const switched =
          action === 'new-db' ? await wiki.newDb() : action === 'open-db' ? await wiki.openDb() : await wiki.openSampleDb()
        if (switched) {
          await useWiki.getState().loadAll()
          const info = useWiki.getState().dbInfo
          s.toast(`„${info?.name ?? ''}“ geöffnet.`)
        }
        break
      }
      case 'backup-db': {
        await flushPending()
        const file = await wiki.backupDb()
        if (file) s.toast(`Sicherung gespeichert: ${file}`)
        break
      }
      case 'reveal-db':
        await wiki.revealDb()
        break
      case 'purge-wiki':
        await purgeWikiData()
        break
      case 'search':
      case 'trash':
      case 'outages':
      case 'changes':
      case 'approvals':
      case 'shortcuts':
      case 'about':
        s.setDialog(action)
        break
      case 'logout':
        await s.logout()
        break
      case 'change-password':
        if (s.session) s.setDialog('change-password')
        break
      case 'users':
        if (s.can('admin')) s.setDialog('users')
        else if (s.session) s.toast('Nur der Admin kann Benutzer verwalten.', 'error')
        break
      case 'save':
        if (s.session) await s.saveNow()
        break
      case 'export-pdf':
        if (s.session && s.tree) await s.exportPdf(s.selectedId ?? s.tree.rootId)
        break
      case 'check-updates':
        s.setDialog('update')
        s.setUpdate(await wiki.checkForUpdates())
        break
      case 'auto-layout':
        s.setView('map')
        if (s.tree) await s.resetLayout(s.tree.rootId)
        break
      case 'toggle-links':
        s.setView('map')
        s.toggleLinks()
        break
      case 'fit':
        s.setView('map')
        s.requestFit()
        break
      case 'show-map':
        s.setView('map')
        break
      case 'show-tasks':
        if (s.session) s.setView('tasks')
        break
    }
  } catch (err) {
    s.toast(errorMessage(err), 'error')
  }
}

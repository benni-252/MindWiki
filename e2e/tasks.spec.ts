import { expect, test, type ElectronApplication, type Page } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'
import { openDatabase } from '../src/main/db'
import { WikiStore } from '../src/main/store'
import { addDays, nextWeekFriday, todayString } from '../src/renderer/src/tasks/dates'
import { dropFiles, launch, login, makeWorkDir, MINDTODO, removeDir, shots } from './app'

const workDir = makeWorkDir()
const dbFile = path.join(workDir, 'Team.db')
let running: ElectronApplication | null = null

test.afterAll(async () => {
  await running?.close().catch(() => undefined)
  removeDir(workDir)
})

const card = (page: Page, title: string) => page.locator('.task-card', { hasText: title })
const column = (page: Page, title: string) =>
  page.locator('.board-col', { has: page.locator('.col-head h2', { hasText: new RegExp(`^${title}$`) }) })

function readBoard() {
  const store = new WikiStore(openDatabase(dbFile, 'Team'), 'test')
  try {
    return store.tasks.getTaskBoard()
  } finally {
    store.db.close()
  }
}

test('Aufgaben wie im Planner: Buckets, Karten, Details, Ziehen, Gruppieren, Filter', async () => {
  const setup = new WikiStore(openDatabase(dbFile, 'Team'), 'admin')
  const server = setup.createArticle(setup.rootId(), 'SRV-SQL01')
  setup.createUser('Ben', 'demo', 'author')
  setup.db.close()

  let { app, page } = await launch(workDir, 'Team.db')
  running = app

  // Reiter wechseln: noch leer
  await page.getByRole('button', { name: 'Aufgaben', exact: true }).click()
  await expect(page.locator('.board-empty')).toBeVisible()
  await expect(page.locator('.workspace')).toHaveClass(/behind/)

  // Buckets anlegen
  for (const name of ['Zu erledigen', 'Diese Woche']) {
    await page.getByRole('button', { name: 'Neuen Bucket hinzufügen' }).click()
    await page.getByLabel('Name des neuen Buckets').fill(name)
    await page.keyboard.press('Enter')
    await expect(column(page, name)).toBeVisible()
  }
  await expect(page.locator('.board-empty')).toHaveCount(0)

  // Aufgaben hinzufügen – das Formular bleibt offen, neue stehen oben
  const todo = column(page, 'Zu erledigen')
  await todo.getByRole('button', { name: 'Aufgabe hinzufügen' }).click()
  await todo.getByLabel('Name der neuen Aufgabe').fill('Backup prüfen')
  await page.keyboard.press('Enter')
  await expect(card(page, 'Backup prüfen')).toBeVisible()
  await todo.getByLabel('Name der neuen Aufgabe').fill('Server patchen')
  await page.keyboard.press('Enter')
  await expect(todo.locator('.task-title')).toHaveText(['Server patchen', 'Backup prüfen'])
  await page.keyboard.press('Escape')
  await expect(todo.locator('.add-task-form')).toHaveCount(0)

  // Details: Priorität, Fälligkeit, Zuweisung, Bezeichnung, Checkliste, Artikel, Notiz, Kommentar
  await card(page, 'Server patchen').locator('.task-title').click()
  const dialog = page.locator('.task-modal')
  await expect(dialog).toBeVisible()
  await dialog.locator('label', { hasText: 'Priorität' }).locator('select').selectOption('urgent')
  await dialog.locator('label', { hasText: 'Fälligkeitsdatum' }).locator('input').fill('2030-01-15')

  await dialog.getByRole('button', { name: 'Zuweisen', exact: true }).click()
  await dialog.getByRole('dialog', { name: 'Zuweisen' }).getByRole('button', { name: 'Ben' }).click()
  await expect(dialog.locator('.td-person')).toContainText('Ben')
  // Esc schließt erst das Auswahlfeld, nicht den Dialog
  await page.keyboard.press('Escape')
  await expect(dialog.getByRole('dialog', { name: 'Zuweisen' })).toHaveCount(0)
  await expect(dialog).toBeVisible()

  await dialog.getByRole('button', { name: 'Bezeichnung hinzufügen' }).click()
  await dialog.getByLabel('Neue Bezeichnung').fill('Server')
  await dialog.getByRole('button', { name: 'Anlegen' }).click()
  await expect(dialog.locator('.td-labels > .label-chip')).toContainText('Server')
  await page.keyboard.press('Escape')

  const addItem = dialog.getByLabel('Element zur Checkliste hinzufügen')
  await addItem.fill('Updates einspielen')
  await addItem.press('Enter')
  await addItem.fill('Neustart')
  await addItem.press('Enter')
  await expect(dialog.locator('.td-check')).toHaveCount(2)
  await dialog.getByLabel('Updates einspielen erledigt').check()

  await dialog.getByRole('button', { name: 'Artikel verknüpfen' }).click()
  await dialog.getByLabel('Artikel suchen').fill('sql')
  await page.keyboard.press('Enter')
  await expect(dialog.locator('.td-article')).toContainText('SRV-SQL01')

  await dialog.getByLabel('Notizen').fill('Wartungsfenster beachten')
  await dialog.getByLabel('Neuer Kommentar').fill('Termin steht.')
  await dialog.getByRole('button', { name: 'Senden' }).click()
  await expect(dialog.locator('.td-comments li')).toContainText('Termin steht.')
  await page.screenshot({ path: path.join(shots, 'aufgaben-details.png') })
  await dialog.getByRole('button', { name: 'Fertig' }).click()
  await expect(dialog).toHaveCount(0)

  // Die Karte zeigt alles auf einen Blick
  const patch = card(page, 'Server patchen')
  await expect(patch.locator('.prio-icon.urgent')).toBeVisible()
  await expect(patch.locator('.label-chip')).toHaveText('Server')
  await expect(patch.locator('.task-badge', { hasText: '1/2' })).toBeVisible()
  await expect(patch.locator('.due-chip')).toContainText('15.01.2030')
  await expect(patch.locator('.task-article')).toContainText('SRV-SQL01')
  await expect(patch.locator('.avatar')).toHaveText('BE')

  let board = readBoard()
  const [todoId, weekId] = board.buckets.map((b) => b.id)
  expect(board.tasks.find((t) => t.title === 'Server patchen')).toMatchObject({
    priority: 'urgent',
    dueDate: '2030-01-15',
    assignees: ['Ben'],
    articleId: server,
    notes: 'Wartungsfenster beachten',
    commentCount: 1,
    createdBy: 'admin'
  })

  // In den anderen Bucket ziehen
  await patch.dragTo(column(page, 'Diese Woche').locator('.col-body'))
  await expect(column(page, 'Diese Woche').locator('.task-title')).toHaveText(['Server patchen'])
  await expect.poll(() => readBoard().tasks.find((t) => t.title === 'Server patchen')?.bucketId).toBe(weekId)

  // Abhaken: wandert unten in „Erledigt“
  await card(page, 'Backup prüfen').getByRole('button', { name: 'Als erledigt markieren' }).click()
  await expect(todo.locator('.done-toggle')).toContainText('1')
  await expect(card(page, 'Backup prüfen')).toHaveCount(0)
  await todo.locator('.done-toggle').click()
  await expect(card(page, 'Backup prüfen')).toHaveClass(/\bdone\b/)

  // Nach Fortschritt gruppieren und in „In Bearbeitung“ ziehen
  await page.getByRole('button', { name: /Gruppieren nach/ }).click()
  await page.getByRole('menuitemradio', { name: 'Fortschritt' }).click()
  await expect(column(page, 'Erledigt').locator('.task-title')).toHaveText(['Backup prüfen'])
  await card(page, 'Backup prüfen').dragTo(column(page, 'In Bearbeitung').locator('.col-body'))
  await expect(column(page, 'In Bearbeitung').locator('.task-title')).toHaveText(['Backup prüfen'])
  await expect.poll(() => readBoard().tasks.find((t) => t.title === 'Backup prüfen')?.progress).toBe('active')

  // Nach Person gruppieren: von Ben zu admin ziehen
  await page.getByRole('button', { name: /Gruppieren nach/ }).click()
  await page.getByRole('menuitemradio', { name: 'Zugewiesen an' }).click()
  await card(page, 'Server patchen').dragTo(column(page, 'admin').locator('.col-body'))
  await expect(column(page, 'admin').locator('.task-title')).toHaveText(['Server patchen'])
  await expect.poll(() => readBoard().tasks.find((t) => t.title === 'Server patchen')?.assignees).toEqual(['admin'])

  // Filter
  await page.getByRole('button', { name: 'Mir zugewiesen' }).click()
  await expect(page.locator('.task-card .task-title')).toHaveText(['Server patchen'])
  await page.getByRole('button', { name: 'Mir zugewiesen' }).click()
  await page.getByLabel('Aufgaben filtern').fill('wartungsfenster')
  await expect(page.locator('.task-card .task-title')).toHaveText(['Server patchen'])
  await page.getByLabel('Aufgaben filtern').fill('')
  await page.getByRole('button', { name: /^Filter/ }).click()
  await page.locator('.filter-option', { hasText: 'Dringend' }).locator('input').check()
  await expect(page.locator('.task-card .task-title')).toHaveText(['Server patchen'])
  await page.getByRole('button', { name: 'Alle löschen' }).click()
  await page.keyboard.press('Escape')
  await expect(page.locator('.task-card')).toHaveCount(2)

  // Liste; ein anderer Rechner legt etwas an → erscheint von selbst
  await page.getByRole('tab', { name: 'Liste' }).click()
  await expect(page.locator('.task-list tbody tr')).toHaveCount(2)
  const other = new WikiStore(openDatabase(dbFile, 'Team'), 'Ben')
  other.tasks.createTask(todoId, 'Von Ben angelegt')
  other.db.close()
  await expect(page.locator('.task-list tbody tr', { hasText: 'Von Ben angelegt' })).toBeVisible()
  await page.getByRole('tab', { name: 'Board' }).click()

  // Der Artikel auf der Karte führt in die Mind Map; dort steht die Aufgabe im Artikel
  await page.getByRole('button', { name: /Gruppieren nach/ }).click()
  await page.getByRole('menuitemradio', { name: 'Bucket' }).click()
  await card(page, 'Server patchen').locator('.task-article').click()
  await expect(page.locator('.tasks-view')).toHaveCount(0)
  await expect(page.locator('.panel .article-title')).toHaveValue('SRV-SQL01')
  await expect(page.locator('.article-task-list li')).toContainText('Server patchen')
  // Neue Aufgabe direkt aus dem Artikel
  await page.getByLabel('Neue Aufgabe zu diesem Artikel').fill('Index neu aufbauen')
  await page.keyboard.press('Enter')
  await expect(page.locator('.article-task-list li')).toHaveCount(2)
  await page.locator('.article-task-list li', { hasText: 'Index neu aufbauen' }).click()
  await expect(dialog.locator('.td-title')).toHaveValue('Index neu aufbauen')
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  // admin hat jetzt eine offene Aufgabe
  await expect(page.locator('.tab-count')).toHaveText('1')
  await app.close()

  // Neustart: alles noch da, Start in der Mind Map
  ;({ app, page } = await launch(workDir, 'Team.db', {}, { username: 'Ben', password: 'demo' }))
  running = app
  await expect(page.locator('.tasks-view')).toHaveCount(0)
  await expect(page.locator('.tab-count')).toHaveCount(0)
  await page.keyboard.press('Control+2')
  await expect(page.locator('.tasks-view')).toBeVisible()
  await expect(column(page, 'Zu erledigen').locator('.task-title')).toHaveText([
    'Index neu aufbauen',
    'Von Ben angelegt',
    'Backup prüfen'
  ])

  // Bucket mit allen Aufgaben löschen (nach Nachfrage)
  await column(page, 'Diese Woche').getByRole('button', { name: 'Bucket-Aktionen' }).click()
  await page.getByRole('button', { name: 'Bucket löschen' }).click()
  await expect(page.locator('.modal')).toContainText('„Diese Woche“ und die Aufgabe darin')
  await page.locator('.modal').getByRole('button', { name: 'Löschen' }).click()
  await expect(column(page, 'Diese Woche')).toHaveCount(0)
  expect(readBoard().tasks.map((t) => t.title).sort()).toEqual(['Backup prüfen', 'Index neu aufbauen', 'Von Ben angelegt'])
  await expect(page.locator('.toast.error')).toHaveCount(0)
  await app.close()
  running = null
})

test('Beispiel-Aufgaben in MindTodo (Bild für die Anleitung)', async () => {
  const sampleDir = makeWorkDir()
  try {
    const { app, page } = await launch(sampleDir, null, { ...MINDTODO, MINDWIKI_DOCUMENTS: path.join(sampleDir, 'Dokumente') }, null)
    running = app
    await login(page, { username: 'Anna', password: 'demo' })
    // Anna hat drei offene Aufgaben, eine davon überfällig
    await expect(page.locator('.tab-count')).toHaveText('3')
    await expect(page.locator('.tab-count')).toHaveClass(/late/)
    await page.getByRole('button', { name: /^Aufgaben/ }).click()
    await expect(page.locator('.board-col')).toHaveCount(4)
    await expect(card(page, 'Laufwerk D:').locator('.task-preview-checklist li')).toHaveCount(5)
    // Überfällige Karten sind rot – nicht die von heute und nicht erledigte mit altem Datum
    await expect(card(page, 'VPN-Zertifikat erneuern')).toHaveClass(/\boverdue\b/)
    await expect(card(page, 'Laufwerk D:')).not.toHaveClass(/\boverdue\b/)
    await expect(page.locator('.task-card.overdue')).toHaveCount(1)
    await page.mouse.move(700, 820)
    await page.waitForTimeout(300)
    await page.screenshot({ path: path.join(shots, 'aufgaben.png') })
    // Auch in der Liste ist die überfällige Zeile rot
    await page.getByRole('tab', { name: 'Liste' }).click()
    await expect(page.locator('.task-list tbody tr.overdue')).toHaveCount(1)
    await expect(page.locator('.task-list tbody tr.overdue')).toContainText('VPN-Zertifikat erneuern')
    await page.screenshot({ path: path.join(shots, 'aufgaben-liste.png') })
    await app.close()
    running = null
  } finally {
    removeDir(sampleDir)
  }
})

test('Kontextmenü einer Aufgabe: Status, Fälligkeit, Zuweisen, Löschen', async () => {
  const file = path.join(workDir, 'Menue.db')
  const setup = new WikiStore(openDatabase(file, 'Menue'), 'admin')
  const article = setup.createArticle(setup.rootId(), 'Firewall')
  setup.createUser('Anna', 'demo', 'editor')
  setup.createUser('Ben', 'demo', 'author')
  const bucket = setup.tasks.createBucket('Zu erledigen')
  setup.tasks.createTask(bucket, 'Regeln prüfen', { articleId: article })
  setup.tasks.createTask(bucket, 'Lizenz verlängern')
  setup.db.close()
  const saved = (title: string) => {
    const store = new WikiStore(openDatabase(file, 'Menue'), 'test')
    try {
      return store.tasks.getTaskBoard().tasks.find((t) => t.title === title)
    } finally {
      store.db.close()
    }
  }

  const { app, page } = await launch(workDir, 'Menue.db')
  running = app
  await page.getByRole('button', { name: 'Aufgaben', exact: true }).click()
  const menu = page.locator('.task-menu')
  const rules = card(page, 'Regeln prüfen')

  // Status
  await rules.click({ button: 'right' })
  await expect(menu).toBeVisible()
  await expect(menu.getByRole('menuitemradio', { name: 'Nicht begonnen' })).toHaveAttribute('aria-checked', 'true')
  await menu.getByRole('menuitemradio', { name: 'In Bearbeitung' }).click()
  await expect(menu).toHaveCount(0)
  await expect(rules.locator('.progress-icon.active')).toBeVisible()
  await expect.poll(() => saved('Regeln prüfen')?.progress).toBe('active')
  // Der Rechtsklick öffnet nicht die Details
  await expect(page.locator('.task-modal')).toHaveCount(0)

  // Fälligkeit: Schnellauswahl und eigenes Datum
  await rules.click({ button: 'right' })
  await menu.getByRole('button', { name: /Fälligkeit/ }).click()
  await menu.getByRole('menuitemradio', { name: /^Morgen/ }).click()
  await expect(rules.locator('.due-chip')).toHaveText('Morgen')
  await rules.click({ button: 'right' })
  await expect(menu.getByRole('button', { name: /Fälligkeit/ })).toContainText('Morgen')
  await menu.getByRole('button', { name: /Fälligkeit/ }).click()
  await menu.getByLabel('Fälligkeitsdatum wählen').fill('2031-03-14')
  await menu.getByRole('button', { name: 'Setzen' }).click()
  await expect(rules.locator('.due-chip')).toContainText('14.03.2031')
  await expect.poll(() => saved('Regeln prüfen')?.dueDate).toBe('2031-03-14')

  // Zuweisen: mehrere Personen nacheinander, das Menü bleibt offen
  await rules.click({ button: 'right' })
  await menu.getByRole('button', { name: /Zuweisen/ }).click()
  await menu.getByRole('menuitemcheckbox', { name: 'Ben' }).click()
  await menu.getByRole('menuitemcheckbox', { name: 'Anna' }).click()
  await expect(menu.getByRole('menuitemcheckbox', { name: 'Anna' })).toHaveAttribute('aria-checked', 'true')
  await page.waitForTimeout(300)
  await page.screenshot({ path: path.join(shots, 'aufgaben-kontextmenue.png') })
  await page.keyboard.press('Escape')
  await expect(menu).toHaveCount(0)
  await expect(rules.locator('.avatar')).toHaveText(['AN', 'BE'])
  await expect.poll(() => saved('Regeln prüfen')?.assignees).toEqual(['Anna', 'Ben'])
  // Jemand anderem zuweisen: Ben raus, admin rein
  await rules.click({ button: 'right' })
  await menu.getByRole('button', { name: /Zuweisen/ }).click()
  await menu.getByRole('menuitemcheckbox', { name: 'Ben' }).click()
  await menu.getByRole('menuitemcheckbox', { name: 'admin' }).click()
  await page.keyboard.press('Escape')
  await expect.poll(() => saved('Regeln prüfen')?.assignees).toEqual(['admin', 'Anna'])
  await rules.click({ button: 'right' })
  await menu.getByRole('button', { name: /Zuweisen/ }).click()
  await menu.getByRole('button', { name: 'Niemandem zuweisen' }).click()
  await expect(rules.locator('.avatar')).toHaveCount(0)

  // Priorität
  await rules.click({ button: 'right' })
  await menu.getByRole('button', { name: /Priorität/ }).click()
  await menu.getByRole('menuitemradio', { name: 'Dringend' }).click()
  await expect(rules.locator('.prio-icon.urgent')).toBeVisible()

  // Auch in der Liste: Rechtsklick auf die Zeile → Löschen (mit Nachfrage)
  await page.getByRole('tab', { name: 'Liste' }).click()
  const row = page.locator('.task-list tbody tr', { hasText: 'Lizenz verlängern' })
  await row.click({ button: 'right' })
  await expect(row).toHaveClass(/menu-open/)
  await menu.getByRole('button', { name: 'Löschen' }).click()
  await page.locator('.modal').getByRole('button', { name: 'Löschen' }).click()
  await expect(row).toHaveCount(0)
  await expect.poll(() => saved('Lizenz verlängern')).toBeUndefined()

  // Und im Artikel: Rechtsklick auf die Aufgabe → Erledigt
  await page.getByRole('tab', { name: 'Board' }).click()
  await rules.locator('.task-article').click()
  const inArticle = page.locator('.article-task-list li', { hasText: 'Regeln prüfen' })
  await inArticle.click({ button: 'right' })
  await menu.getByRole('menuitemradio', { name: 'Erledigt' }).click()
  await expect(inArticle).toHaveClass(/\bdone\b/)
  await expect.poll(() => saved('Regeln prüfen')?.progress).toBe('done')

  // Entf auf einer ausgewählten Karte löscht ebenfalls (nach Nachfrage)
  await page.keyboard.press('Control+2')
  await page.locator('.done-toggle').click()
  await rules.focus()
  await page.keyboard.press('Delete')
  await expect(page.locator('.modal')).toContainText('Regeln prüfen')
  await page.locator('.modal').getByRole('button', { name: 'Abbrechen' }).click()
  await expect(rules).toBeVisible()
  await expect(page.locator('.toast.error')).toHaveCount(0)
  await app.close()
  running = null
})

test('Kürzel in Datumsfeldern: h = heute, m = morgen, n = Freitag nächste Woche', async () => {
  const file = path.join(workDir, 'Datum.db')
  const setup = new WikiStore(openDatabase(file, 'Datum'), 'admin')
  const bucket = setup.tasks.createBucket('Zu erledigen')
  setup.tasks.createTask(bucket, 'Backup testen')
  setup.db.close()
  const saved = (title: string) => {
    const store = new WikiStore(openDatabase(file, 'Datum'), 'test')
    try {
      return store.tasks.getTaskBoard().tasks.find((t) => t.title === title)
    } finally {
      store.db.close()
    }
  }
  const today = todayString()

  const { app, page } = await launch(workDir, 'Datum.db', MINDTODO)
  running = app
  await page.getByRole('button', { name: 'Aufgaben', exact: true }).click()

  // Details: Startdatum h, Fälligkeitsdatum n, dann m
  await card(page, 'Backup testen').locator('.task-title').click()
  const dialog = page.locator('.task-modal')
  await expect(dialog.locator('.td-date-hint')).toContainText('Freitag nächste Woche')
  const start = dialog.locator('label', { hasText: 'Startdatum' }).locator('input')
  const due = dialog.locator('label', { hasText: 'Fälligkeitsdatum' }).locator('input')
  await start.focus()
  await page.keyboard.press('h')
  await expect(start).toHaveValue(today)
  await due.focus()
  await page.keyboard.press('n')
  await expect(due).toHaveValue(nextWeekFriday(today))
  await expect.poll(() => saved('Backup testen')).toMatchObject({ startDate: today, dueDate: nextWeekFriday(today) })
  await page.keyboard.press('Shift+M')
  await expect(due).toHaveValue(addDays(today, 1))
  await expect.poll(() => saved('Backup testen')?.dueDate).toBe(addDays(today, 1))
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)

  // Beim Anlegen: Fällig m
  const column = page.locator('.board-col', { hasText: 'Zu erledigen' })
  await column.getByRole('button', { name: 'Aufgabe hinzufügen' }).click()
  await column.getByLabel('Name der neuen Aufgabe').fill('Patchday vorbereiten')
  await column.getByLabel('Fälligkeitsdatum').focus()
  await page.keyboard.press('m')
  await expect(column.getByLabel('Fälligkeitsdatum')).toHaveValue(addDays(today, 1))
  await column.getByRole('button', { name: 'Aufgabe hinzufügen', exact: true }).last().click()
  await expect(card(page, 'Patchday vorbereiten').locator('.due-chip')).toHaveText('Morgen')
  await page.keyboard.press('Escape')

  // Im Kontextmenü: eigenes Datum mit n, dann „Setzen“
  await card(page, 'Patchday vorbereiten').click({ button: 'right' })
  const menu = page.locator('.task-menu')
  await menu.getByRole('button', { name: /Fälligkeit/ }).click()
  await menu.getByLabel('Fälligkeitsdatum wählen').focus()
  await page.keyboard.press('n')
  await expect(menu.getByLabel('Fälligkeitsdatum wählen')).toHaveValue(nextWeekFriday(today))
  await menu.getByRole('button', { name: 'Setzen' }).click()
  await expect.poll(() => saved('Patchday vorbereiten')?.dueDate).toBe(nextWeekFriday(today))
  await expect(page.locator('.toast.error')).toHaveCount(0)
  await app.close()
  running = null
})

test('Anhänge an Aufgaben; Karten im Bucket „Erledigt“ sind erledigt', async () => {
  const dir = makeWorkDir()
  const file = path.join(dir, 'Anhaenge.db')
  const withStore = <T>(fn: (store: WikiStore) => T): T => {
    const store = new WikiStore(openDatabase(file, 'Team'), 'test')
    try {
      return fn(store)
    } finally {
      store.db.close()
    }
  }
  const saved = (title: string) => withStore((s) => s.tasks.getTaskBoard().tasks.find((t) => t.title === title))
  const attachments = (title: string) =>
    withStore((s) => {
      const t = s.tasks.getTaskBoard().tasks.find((x) => x.title === title)
      return t ? s.tasks.getTaskAttachments(t.id).map((a) => a.name) : []
    })
  try {
    withStore((s) => {
      const todo = s.tasks.createBucket('Zu erledigen')
      s.tasks.createBucket('Erledigt')
      s.tasks.createTask(todo, 'Toner bestellen')
      s.tasks.createTask(todo, 'Drucker tauschen')
    })
    const { app, page } = await launch(dir, 'Anhaenge.db', MINDTODO)
    running = app
    const toast = (text: string | RegExp) => page.locator('.toast', { hasText: text })
    await page.keyboard.press('Control+2')
    const printer = card(page, 'Drucker tauschen')
    await expect(printer).toBeVisible()

    // Aus dem Explorer auf die Karte gezogen
    await dropFiles(page, '.task-card:has-text("Drucker tauschen")', [
      { name: 'Angebot.pdf', text: '%PDF Angebot Drucker', type: 'application/pdf' }
    ])
    await expect(toast('Datei angehängt.')).toBeVisible()
    await expect(printer.getByTitle('1 Anhang')).toHaveText('1')

    // Über das Kontextmenü mit dem Datei-Dialog – ein Programm wird abgelehnt
    const manual = path.join(dir, 'Anleitung.txt')
    const program = path.join(dir, 'treiber.exe')
    fs.writeFileSync(manual, 'Fach 2 zuerst leeren')
    fs.writeFileSync(program, 'MZ')
    await app.evaluate(({ dialog }, files) => {
      dialog.showOpenDialog = (async () => ({ canceled: false, filePaths: files })) as typeof dialog.showOpenDialog
    }, [manual, program])
    await printer.click({ button: 'right' })
    await page.locator('.task-menu').getByRole('button', { name: 'Datei anhängen…' }).click()
    await expect(toast('„treiber.exe“ kann nicht angehängt werden')).toBeVisible()
    await expect(printer.getByTitle('2 Anhänge')).toHaveText('2')
    expect(attachments('Drucker tauschen')).toEqual(['Angebot.pdf', 'Anleitung.txt'])

    // Details: Liste, hineinziehen, öffnen, speichern, entfernen
    await printer.locator('.task-title').click()
    const section = page.locator('.task-modal section.attachments')
    await expect(section.locator('.att-name')).toHaveText(['Angebot.pdf', 'Anleitung.txt'])
    await expect(section.locator('.att-meta').first()).toContainText('20 Byte · admin')
    await dropFiles(page, '.task-modal section.attachments', [{ name: 'Foto.png', text: 'PNG', type: 'image/png' }])
    await expect(section.locator('.att-name')).toHaveText(['Angebot.pdf', 'Anleitung.txt', 'Foto.png'])
    await page.waitForTimeout(300)
    await page.screenshot({ path: path.join(shots, 'aufgaben-anhaenge.png') })

    await app.evaluate(({ shell }) => {
      const g = globalThis as unknown as { opened: string[] }
      g.opened = []
      shell.openPath = async (p: string) => {
        g.opened.push(p)
        return ''
      }
    })
    await section.locator('.att-name', { hasText: 'Angebot.pdf' }).click()
    await expect.poll(() => app.evaluate(() => (globalThis as unknown as { opened: string[] }).opened.length)).toBe(1)
    const opened = await app.evaluate(() => (globalThis as unknown as { opened: string[] }).opened[0])
    expect(path.basename(opened)).toBe('Angebot.pdf')
    expect(fs.readFileSync(opened, 'utf8')).toBe('%PDF Angebot Drucker')
    expect(fs.statSync(opened).mode & 0o222).toBe(0)

    const copy = path.join(dir, 'Kopie Anleitung.txt')
    await app.evaluate(({ dialog }, target) => {
      dialog.showSaveDialog = (async () => ({ canceled: false, filePath: target })) as typeof dialog.showSaveDialog
    }, copy)
    await section.getByRole('button', { name: 'Anleitung.txt speichern unter' }).click()
    await expect(toast(`Gespeichert: ${copy}`)).toBeVisible()
    expect(fs.readFileSync(copy, 'utf8')).toBe('Fach 2 zuerst leeren')

    await section.getByRole('button', { name: 'Foto.png entfernen' }).click()
    await page.getByRole('dialog', { name: 'Anhang entfernen?' }).getByRole('button', { name: 'Entfernen' }).click()
    await expect(section.locator('.att-name')).toHaveText(['Angebot.pdf', 'Anleitung.txt'])
    await page.locator('.task-modal').getByRole('button', { name: 'Fertig' }).click()
    await expect(printer.getByTitle('2 Anhänge')).toHaveText('2')

    // In den Bucket „Erledigt“ gezogen: abgehakt und dort sichtbar (nicht eingeklappt)
    const doneCol = column(page, 'Erledigt')
    await card(page, 'Toner bestellen').dragTo(doneCol.locator('.col-body'))
    await expect(doneCol.locator('.task-card')).toHaveText(/Toner bestellen/)
    await expect(card(page, 'Toner bestellen')).toHaveClass(/\bdone\b/)
    await expect(doneCol.locator('.done-toggle')).toHaveCount(0)
    await expect.poll(() => saved('Toner bestellen')?.progress).toBe('done')
    await expect.poll(() => saved('Toner bestellen')?.completedBy).toBe('admin')
    await page.waitForTimeout(300)
    await page.screenshot({ path: path.join(shots, 'aufgaben-erledigt.png') })

    // Wieder herausgezogen: offen
    await card(page, 'Toner bestellen').dragTo(column(page, 'Zu erledigen').locator('.col-body'))
    await expect(column(page, 'Zu erledigen').locator('.task-card', { hasText: 'Toner bestellen' })).not.toHaveClass(/\bdone\b/)
    await expect.poll(() => saved('Toner bestellen')?.progress).toBe('open')

    // Direkt in „Erledigt“ angelegt: gleich erledigt
    await doneCol.getByRole('button', { name: 'Aufgabe hinzufügen' }).click()
    await doneCol.getByLabel('Name der neuen Aufgabe').fill('Alte Patronen entsorgt')
    await page.keyboard.press('Enter')
    await expect(card(page, 'Alte Patronen entsorgt')).toHaveClass(/\bdone\b/)
    await expect.poll(() => saved('Alte Patronen entsorgt')?.progress).toBe('done')

    // Auch in der Liste: Büroklammer mit Anzahl hinter dem Titel
    await page.getByRole('tab', { name: 'Liste' }).click()
    const row = (title: string) => page.locator('.task-list tbody tr', { hasText: title })
    await expect(row('Drucker tauschen').locator('.tl-attachments')).toHaveText('2')
    await expect(row('Drucker tauschen').getByTitle('2 Anhänge')).toBeVisible()
    await expect(row('Toner bestellen').locator('.tl-attachments')).toHaveCount(0)
    await page.waitForTimeout(300)
    await page.screenshot({ path: path.join(shots, 'aufgaben-liste-anhaenge.png') })
    await expect(page.locator('.toast.error', { hasNotText: 'treiber.exe' })).toHaveCount(0)
    await app.close()
    running = null
  } finally {
    removeDir(dir)
  }
})

test('MindTodo: nur die Aufgaben; Admin löscht die Mind-Map-Daten, die Aufgaben bleiben', async () => {
  const dir = makeWorkDir()
  try {
    // Wie nach dem Update von MindWiki: Datei im bisherigen Ordner „MindWiki“, noch keine Einstellungen
    const documents = path.join(dir, 'Dokumente')
    const file = path.join(documents, 'MindWiki', 'Wiki.db')
    fs.mkdirSync(path.dirname(file), { recursive: true })
    const setup = new WikiStore(openDatabase(file, 'Team'), 'admin')
    const server = setup.createArticle(setup.rootId(), 'SRV-SQL01')
    setup.addAttachment(server, 'Handbuch.pdf', new TextEncoder().encode('%PDF Handbuch'))
    setup.tasks.createTask(setup.tasks.createBucket('Zu erledigen'), 'Laufwerk vergrößern', { articleId: server })
    setup.db.close()

    const { app, page } = await launch(dir, null, { ...MINDTODO, MINDWIKI_DOCUMENTS: documents })
    running = app

    // Nur der Reiter „Aufgaben“ – keine Mind Map, keine Suche, kein Verlauf, kein Papierkorb
    await expect(page.locator('.tasks-view')).toBeVisible()
    await expect(page.locator('.view-tab')).toHaveCount(1)
    await expect(page.locator('.view-tab')).toContainText('Aufgaben')
    await expect(page.locator('.mm-wrapper, .search-trigger, .panel')).toHaveCount(0)
    await expect(page.getByTitle('Papierkorb')).toHaveCount(0)
    await expect(page.locator('.brand-text strong')).toHaveText('MindTodo')
    expect(await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].getTitle())).toBe('Wiki – MindTodo')
    const menu = await app.evaluate(({ Menu }) =>
      Menu.getApplicationMenu()!.items.flatMap((i) => (i.submenu?.items ?? []).map((x) => x.label))
    )
    expect(menu).toEqual(expect.arrayContaining(['Neue Datei…', 'Datei öffnen…', 'Mind-Map-Daten löschen…', 'Über MindTodo']))
    for (const gone of ['Mind Map', 'Suchen…', 'Papierkorb', 'Freigaben…', 'Artikel als PDF exportieren…']) {
      expect(menu).not.toContain(gone)
    }
    // Kürzel der Mind Map tun nichts
    await page.keyboard.press('Control+k')
    await page.keyboard.press('Control+1')
    await expect(page.locator('.tasks-view')).toBeVisible()
    await expect(page.locator('.modal')).toHaveCount(0)

    // Die Karte zeigt keinen Artikel, die Details keine Verknüpfung
    const task = card(page, 'Laufwerk vergrößern')
    await expect(task.locator('.task-article')).toHaveCount(0)
    await task.locator('.task-title').click()
    await expect(page.locator('.task-modal')).toBeVisible()
    await expect(page.locator('.task-modal')).not.toContainText('Wiki-Artikel')
    await page.locator('.task-modal').getByRole('button', { name: 'Fertig' }).click()

    // Admin: Mind-Map-Daten löschen – mit Nachfrage, vorher Sicherung
    await page.locator('.user-chip').click()
    await page.getByRole('button', { name: 'Mind-Map-Daten löschen…' }).click()
    const ask = page.getByRole('dialog', { name: 'Mind-Map-Daten löschen?' })
    await expect(ask).toContainText('Die Aufgaben bleiben vollständig erhalten')
    await page.waitForTimeout(300)
    await page.screenshot({ path: path.join(shots, 'mindtodo-loeschen.png') })
    await ask.getByRole('button', { name: 'Endgültig löschen' }).click()
    await expect(page.locator('.toast', { hasText: 'Mind-Map-Daten gelöscht (1 Artikel)' })).toBeVisible()
    await expect(task).toBeVisible()
    // Danach gibt es nichts mehr zu löschen: Menüpunkt weg
    await page.locator('.user-chip').click()
    await expect(page.locator('.user-menu').getByRole('button', { name: 'Passwort ändern' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Mind-Map-Daten löschen…' })).toHaveCount(0)
    await expect(page.locator('.toast.error')).toHaveCount(0)
    await app.close()
    running = null

    // In der Datei: Aufgabe vollständig da (ohne Artikel), Mind Map leer; die Sicherung hat noch alles
    const after = new WikiStore(openDatabase(file, 'x'), 'test')
    expect(after.tasks.getTaskBoard().tasks.map((t) => [t.title, t.articleId])).toEqual([['Laufwerk vergrößern', null]])
    expect(after.getTree().articles).toHaveLength(1)
    expect(after.hasWikiData()).toBe(false)
    after.db.close()
    const backupDir = path.join(path.dirname(file), 'Sicherungen')
    const backups = fs.readdirSync(backupDir).filter((f) => f.includes('vor-Mind-Map-Loeschen'))
    expect(backups).toHaveLength(1)
    const before = new WikiStore(openDatabase(path.join(backupDir, backups[0]), 'x'), 'test')
    expect(before.getTree().articles.map((a) => a.title)).toContain('SRV-SQL01')
    expect(before.getAttachments(server).map((a) => a.name)).toEqual(['Handbuch.pdf'])
    before.db.close()
  } finally {
    removeDir(dir)
  }
})

test('Checkliste: beim Abhaken nach der Lösung fragen und sie später nachlesen', async () => {
  const dir = makeWorkDir()
  const file = path.join(dir, 'Loesung.db')
  const saved = () => {
    const store = new WikiStore(openDatabase(file, 'Team'), 'test')
    try {
      return store.tasks.getTaskBoard().tasks[0]
    } finally {
      store.db.close()
    }
  }
  try {
    const setup = new WikiStore(openDatabase(file, 'Team'), 'admin')
    const id = setup.tasks.createTask(setup.tasks.createBucket('Zu erledigen'), 'Drucker 1. OG reparieren')
    setup.tasks.addTaskCheckItem(id, 'Papierstau beheben')
    setup.tasks.addTaskCheckItem(id, 'Testseite drucken')
    setup.tasks.updateTask(id, { preview: 'checklist' })
    setup.db.close()

    const { app, page } = await launch(dir, 'Loesung.db', MINDTODO)
    running = app
    const printer = card(page, 'Drucker 1. OG reparieren')
    await printer.locator('.task-title').click()
    const details = page.locator('.task-modal')
    const jam = details.getByLabel('Papierstau beheben erledigt')
    const ask = page.getByRole('dialog', { name: 'Wie wurde es gelöst?' })

    // Einstellung je Aufgabe
    await details.getByLabel('Beim Abhaken nach Lösung fragen').check()
    await expect.poll(() => saved().askSolution).toBe(true)

    // Abhaken fragt nach – ohne Text geht es nicht, Abbrechen lässt den Punkt offen
    await jam.click()
    await expect(ask).toContainText('Papierstau beheben')
    await expect(ask.getByRole('button', { name: 'Abhaken' })).toBeDisabled()
    await ask.getByRole('button', { name: 'Abbrechen' }).click()
    await expect(ask).toHaveCount(0)
    await expect(jam).not.toBeChecked()
    expect(saved().checklist[0].checked).toBe(false)

    // Mit Lösung: abgehakt, die Lösung steht unter dem Punkt
    await jam.click()
    await ask.getByLabel('Lösung').fill('Zerknittertes Blatt aus Fach 2 entfernt, Walze gereinigt.')
    await page.waitForTimeout(200)
    await page.screenshot({ path: path.join(shots, 'checkliste-loesung-frage.png') })
    await ask.getByRole('button', { name: 'Abhaken' }).click()
    await expect(ask).toHaveCount(0)
    await expect(jam).toBeChecked()
    const solution = details.getByLabel('Lösung zu Papierstau beheben')
    await expect(solution).toContainText('Zerknittertes Blatt aus Fach 2 entfernt, Walze gereinigt.')
    await expect(solution).toContainText('admin')
    await expect
      .poll(() => saved().checklist[0])
      .toMatchObject({ checked: true, solution: 'Zerknittertes Blatt aus Fach 2 entfernt, Walze gereinigt.', checkedBy: 'admin' })
    await page.waitForTimeout(200)
    await page.screenshot({ path: path.join(shots, 'checkliste-loesung.png') })

    // Wieder öffnen blendet die Lösung aus; erneut abhaken schlägt sie vor (Strg+Enter hakt ab)
    await jam.click()
    await expect(jam).not.toBeChecked()
    await expect(solution).toHaveCount(0)
    await jam.click()
    await expect(ask.getByLabel('Lösung')).toHaveValue('Zerknittertes Blatt aus Fach 2 entfernt, Walze gereinigt.')
    await ask.getByLabel('Lösung').press('Control+Enter')
    await expect(solution).toBeVisible()
    await details.getByRole('button', { name: 'Fertig' }).click()

    // Auch das Abhaken auf der Karte fragt nach; dort steht die Lösung im Tooltip
    await printer.locator('.task-preview-checklist label', { hasText: 'Testseite drucken' }).locator('input').click()
    await ask.getByLabel('Lösung').fill('Testseite sauber gedruckt.')
    await ask.getByRole('button', { name: 'Abhaken' }).click()
    await expect.poll(() => saved().checklist[1].solution).toBe('Testseite sauber gedruckt.')
    await expect(printer.locator('.task-preview-checklist label', { hasText: 'Papierstau beheben' })).toHaveAttribute(
      'title',
      'Gelöst: Zerknittertes Blatt aus Fach 2 entfernt, Walze gereinigt.'
    )

    // Die Suche findet Aufgaben auch über die Lösung
    await page.getByLabel('Aufgaben filtern').fill('walze')
    await expect(page.locator('.task-card')).toHaveCount(1)
    await page.getByLabel('Aufgaben filtern').fill('kaffeemaschine')
    await expect(page.locator('.task-card')).toHaveCount(0)
    await expect(page.locator('.toast.error')).toHaveCount(0)
    await app.close()
    running = null
  } finally {
    removeDir(dir)
  }
})

test('Checkliste: Punkt mit Begründung auf Warten setzen', async () => {
  const dir = makeWorkDir()
  const file = path.join(dir, 'Warten.db')
  const saved = () => {
    const store = new WikiStore(openDatabase(file, 'Team'), 'test')
    try {
      return store.tasks.getTaskBoard().tasks[0].checklist
    } finally {
      store.db.close()
    }
  }
  try {
    const setup = new WikiStore(openDatabase(file, 'Team'), 'admin')
    const id = setup.tasks.createTask(setup.tasks.createBucket('Zu erledigen'), 'Arbeitsplatz einrichten')
    setup.tasks.addTaskCheckItem(id, 'Notebook installieren')
    setup.tasks.addTaskCheckItem(id, 'Telefon einrichten')
    setup.tasks.updateTask(id, { preview: 'checklist' })
    setup.db.close()

    const { app, page } = await launch(dir, 'Warten.db', MINDTODO)
    running = app
    const desk = card(page, 'Arbeitsplatz einrichten')
    await desk.locator('.task-title').click()
    const details = page.locator('.task-modal')
    const row = details.locator('.td-check', { has: page.getByLabel('Telefon einrichten erledigt') })
    const ask = page.getByRole('dialog', { name: 'Worauf wird gewartet?' })
    const reason = details.getByLabel('Wartet: Telefon einrichten')

    // Ohne Begründung geht es nicht; Abbrechen ändert nichts
    await row.hover()
    await details.getByRole('button', { name: 'Telefon einrichten auf Warten setzen' }).click()
    await expect(ask).toContainText('Telefon einrichten')
    await expect(ask.getByRole('button', { name: 'Auf Warten setzen' })).toBeDisabled()
    await ask.getByRole('button', { name: 'Abbrechen' }).click()
    await expect(reason).toHaveCount(0)

    // Mit Begründung: wartet, die Begründung steht unter dem Punkt
    await row.hover()
    await details.getByRole('button', { name: 'Telefon einrichten auf Warten setzen' }).click()
    await ask.getByLabel('Begründung').fill('Telefon ist bestellt – Lieferung kommt Donnerstag.')
    await ask.getByRole('button', { name: 'Auf Warten setzen' }).click()
    await expect(ask).toHaveCount(0)
    await expect(reason).toContainText('Telefon ist bestellt – Lieferung kommt Donnerstag.')
    await expect(reason).toContainText('Wartet seit')
    await expect(reason).toContainText('admin')
    await expect(details.getByRole('button', { name: 'Telefon einrichten: Warten beenden' })).toHaveText('Wartet')
    await expect
      .poll(() => saved()[1])
      .toMatchObject({ waiting: true, waitingReason: 'Telefon ist bestellt – Lieferung kommt Donnerstag.', waitingBy: 'admin' })
    await page.mouse.move(10, 10)
    await page.waitForTimeout(200)
    await page.screenshot({ path: path.join(shots, 'checkliste-warten.png') })
    await details.getByRole('button', { name: 'Fertig' }).click()

    // Auf der Karte: Sanduhr mit Anzahl, Begründung im Tooltip; die Suche findet sie
    await expect(desk.getByTitle('1 Punkt wartet')).toHaveText('1')
    await expect(desk.locator('.task-preview-checklist label', { hasText: 'Telefon einrichten' })).toHaveAttribute(
      'title',
      'Wartet: Telefon ist bestellt – Lieferung kommt Donnerstag.'
    )
    await page.getByLabel('Aufgaben filtern').fill('lieferung')
    await expect(page.locator('.task-card')).toHaveCount(1)
    await page.getByLabel('Aufgaben filtern').fill('')

    // Abhaken beendet das Warten
    await desk.locator('.task-preview-checklist label', { hasText: 'Telefon einrichten' }).locator('input').click()
    await expect.poll(() => saved()[1]).toMatchObject({ checked: true, waiting: false })
    await expect(desk.getByTitle('1 Punkt wartet')).toHaveCount(0)

    // Erneut auf Warten setzen öffnet den Punkt wieder – die alte Begründung ist vorgeschlagen
    await desk.locator('.task-title').click()
    await row.hover()
    await details.getByRole('button', { name: 'Telefon einrichten auf Warten setzen' }).click()
    await expect(ask.getByLabel('Begründung')).toHaveValue('Telefon ist bestellt – Lieferung kommt Donnerstag.')
    await ask.getByLabel('Begründung').fill('Falsches Modell geliefert, Umtausch läuft.')
    await ask.getByLabel('Begründung').press('Control+Enter')
    await expect(details.getByLabel('Telefon einrichten erledigt')).not.toBeChecked()
    await expect(reason).toContainText('Falsches Modell geliefert, Umtausch läuft.')

    // Warten beenden: ohne Nachfrage, wieder offen
    await details.getByRole('button', { name: 'Telefon einrichten: Warten beenden' }).click()
    await expect(reason).toHaveCount(0)
    await expect.poll(() => saved()[1]).toMatchObject({ checked: false, waiting: false })
    await expect(page.locator('.toast.error')).toHaveCount(0)
    await app.close()
    running = null
  } finally {
    removeDir(dir)
  }
})

test('Links in den Notizen öffnen im Browser', async () => {
  const dir = makeWorkDir()
  const file = path.join(dir, 'Links.db')
  try {
    const setup = new WikiStore(openDatabase(file, 'Team'), 'admin')
    const id = setup.tasks.createTask(setup.tasks.createBucket('Zu erledigen'), 'Drucker 1. OG reparieren')
    setup.tasks.updateTask(id, {
      notes: 'Ticket: https://helpdesk.firma.example/ticket/4711\nHandbuch: www.hersteller.example/handbuch.',
      preview: 'notes'
    })
    setup.db.close()

    const { app, page } = await launch(dir, 'Links.db', MINDTODO)
    running = app
    // Statt des Browsers: merken, was geöffnet würde
    await app.evaluate(({ shell }) => {
      const g = globalThis as unknown as { opened: string[] }
      g.opened = []
      shell.openExternal = async (url: string) => {
        g.opened.push(url)
      }
    })
    const opened = () => app.evaluate(() => (globalThis as unknown as { opened: string[] }).opened)

    // Auf der Karte: Link anklickbar, die Details gehen dabei nicht auf
    const printer = card(page, 'Drucker 1. OG reparieren')
    await printer.locator('.task-preview-notes a', { hasText: 'helpdesk' }).click()
    await expect.poll(opened).toEqual(['https://helpdesk.firma.example/ticket/4711'])
    await expect(page.locator('.task-modal')).toHaveCount(0)

    // In den Details: jeder Link als Knopf unter den Notizen (www. bekommt https://, ohne Punkt am Ende)
    await printer.locator('.task-title').click()
    const details = page.locator('.task-modal')
    const links = details.getByLabel('Links in den Notizen')
    await expect(links.getByRole('button')).toHaveText(['helpdesk.firma.example/ticket/4711', 'www.hersteller.example/handbuch'])
    await links.getByRole('button', { name: 'www.hersteller.example/handbuch' }).click()
    await expect.poll(opened).toEqual(['https://helpdesk.firma.example/ticket/4711', 'https://www.hersteller.example/handbuch'])

    // Neuer Link: sofort als Knopf da, Strg+Klick im Text öffnet ihn auch
    const notes = details.getByLabel('Notizen', { exact: true })
    await notes.fill('Ticket: https://helpdesk.firma.example/ticket/4711\nAngebot: https://shop.example/angebot?nr=17 (gültig bis Freitag)')
    await expect(links.getByRole('button')).toHaveText(['helpdesk.firma.example/ticket/4711', 'shop.example/angebot?nr=17'])
    await page.waitForTimeout(200)
    await page.screenshot({ path: path.join(shots, 'notizen-links.png') })
    await notes.evaluate((el: HTMLTextAreaElement) => {
      const at = el.value.indexOf('shop.example') + 3
      el.setSelectionRange(at, at)
    })
    await notes.dispatchEvent('click', { ctrlKey: true })
    await expect.poll(async () => (await opened()).at(-1)).toBe('https://shop.example/angebot?nr=17')
    // Ohne Strg passiert beim Klick nichts
    const count = (await opened()).length
    await notes.dispatchEvent('click')
    await page.waitForTimeout(200)
    expect(await opened()).toHaveLength(count)

    await details.getByRole('button', { name: 'Fertig' }).click()
    await expect(printer.locator('.task-preview-notes a')).toHaveText([
      'https://helpdesk.firma.example/ticket/4711',
      'https://shop.example/angebot?nr=17'
    ])
    await expect(page.locator('.toast.error')).toHaveCount(0)
    await app.close()
    running = null
  } finally {
    removeDir(dir)
  }
})

test('Links in Lösung und Begründung fürs Warten öffnen im Browser', async () => {
  const dir = makeWorkDir()
  const file = path.join(dir, 'LinksCheck.db')
  try {
    const setup = new WikiStore(openDatabase(file, 'Team'), 'admin')
    const id = setup.tasks.createTask(setup.tasks.createBucket('Zu erledigen'), 'Server neu starten')
    setup.tasks.addTaskCheckItem(id, 'Dienste prüfen')
    setup.tasks.addTaskCheckItem(id, 'Update einspielen')
    setup.tasks.updateTask(id, { askSolution: true })
    setup.db.close()

    const { app, page } = await launch(dir, 'LinksCheck.db', MINDTODO)
    running = app
    await app.evaluate(({ shell }) => {
      const g = globalThis as unknown as { opened: string[] }
      g.opened = []
      shell.openExternal = async (url: string) => {
        g.opened.push(url)
      }
    })
    const lastOpened = () => app.evaluate(() => (globalThis as unknown as { opened: string[] }).opened.at(-1))

    await card(page, 'Server neu starten').locator('.task-title').click()
    const details = page.locator('.task-modal')

    // Lösung: schon im Dialog als Knopf und per Strg+Klick, danach in der Lösung unter dem Punkt
    await details.getByLabel('Dienste prüfen erledigt').click()
    const solve = page.getByRole('dialog', { name: 'Wie wurde es gelöst?' })
    const solution = solve.getByLabel('Lösung', { exact: true })
    await solution.fill('Dienst neu gestartet, siehe https://kb.firma.example/artikel/12.')
    await solve.getByLabel('Links in der Lösung').getByRole('button', { name: 'kb.firma.example/artikel/12' }).click()
    await expect.poll(lastOpened).toBe('https://kb.firma.example/artikel/12')
    await solution.evaluate((el: HTMLTextAreaElement) => {
      const at = el.value.indexOf('kb.firma') + 2
      el.setSelectionRange(at, at)
    })
    await app.evaluate(() => (globalThis as unknown as { opened: string[] }).opened.splice(0))
    await solution.dispatchEvent('click', { ctrlKey: true })
    await expect.poll(lastOpened).toBe('https://kb.firma.example/artikel/12')
    await solve.getByRole('button', { name: 'Abhaken' }).click()
    await app.evaluate(() => (globalThis as unknown as { opened: string[] }).opened.splice(0))
    await details.getByLabel('Lösung zu Dienste prüfen').getByRole('link', { name: 'https://kb.firma.example/artikel/12' }).click()
    await expect.poll(lastOpened).toBe('https://kb.firma.example/artikel/12')
    await expect(details).toBeVisible()

    // Begründung fürs Warten: genauso
    await details.locator('.td-check', { has: page.getByLabel('Update einspielen erledigt') }).hover()
    await details.getByRole('button', { name: 'Update einspielen auf Warten setzen' }).click()
    const wait = page.getByRole('dialog', { name: 'Worauf wird gewartet?' })
    await wait.getByLabel('Begründung', { exact: true }).fill('Wartet auf Freigabe im Ticket www.dienstleister.example/ticket/99')
    await wait.getByLabel('Links in der Begründung').getByRole('button', { name: 'www.dienstleister.example/ticket/99' }).click()
    await expect.poll(lastOpened).toBe('https://www.dienstleister.example/ticket/99')
    await wait.getByRole('button', { name: 'Auf Warten setzen' }).click()
    await app.evaluate(() => (globalThis as unknown as { opened: string[] }).opened.splice(0))
    const reason = details.getByLabel('Wartet: Update einspielen')
    await reason.getByRole('link', { name: 'www.dienstleister.example/ticket/99' }).click()
    await expect.poll(lastOpened).toBe('https://www.dienstleister.example/ticket/99')
    await page.mouse.move(10, 10)
    await page.waitForTimeout(200)
    await page.screenshot({ path: path.join(shots, 'checkliste-links.png') })
    await expect(page.locator('.toast.error')).toHaveCount(0)
    await app.close()
    running = null
  } finally {
    removeDir(dir)
  }
})


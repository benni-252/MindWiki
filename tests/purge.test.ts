import { describe, expect, it } from 'vitest'
import { openDatabase } from '../src/main/db'
import { WikiStore } from '../src/main/store'

const bytes = (text: string) => new TextEncoder().encode(text)

describe('Mind-Map-Daten löschen (MindTodo)', () => {
  it('löscht Artikel, Abläufe, Steckbriefe, Anhänge, Bilder und Verlauf – Aufgaben und Benutzer bleiben', () => {
    const store = new WikiStore(openDatabase(':memory:', 'Team'), 'admin')
    store.createUser('Ben', 'geheim', 'author')
    expect(store.hasWikiData()).toBe(false)

    // Mind Map mit allem, was dazugehört
    const root = store.rootId()
    store.saveArticleContent(root, JSON.stringify({ type: 'doc', content: [] }), 'Willkommen')
    const server = store.createArticle(root, 'Server')
    const sql = store.createArticle(server, 'SRV-SQL01')
    store.addField(sql, 'IP-Adresse', '10.0.0.5')
    store.addItem(store.createChecklist(sql, 'Neustart'), 'Dienste stoppen')
    store.addAttachment(sql, 'Handbuch.pdf', bytes('%PDF Handbuch'))
    store.saveImage('image/png', bytes('PNG'))
    store.addDependency(sql, server)
    store.reportOutage(sql, 'Laufwerk voll')
    store.deleteArticle(store.createArticle(root, 'Alt'))
    expect(store.hasWikiData()).toBe(true)

    // Aufgaben, eine davon mit Artikel und Anhang
    const bucket = store.tasks.createBucket('Zu erledigen')
    const task = store.tasks.createTask(bucket, 'Laufwerk vergrößern', { articleId: sql })
    store.tasks.addTaskAttachment(task, 'Angebot.pdf', bytes('%PDF Angebot'))
    store.tasks.addTaskComment(task, 'Snapshot ist angelegt')
    store.tasks.createTask(bucket, 'Ohne Artikel')

    expect(store.purgeWikiData()).toBe(3)

    const count = (table: string) => (store.db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get() as { n: number }).n
    expect(count('articles')).toBe(1)
    for (const table of ['links', 'dependencies', 'checklists', 'checklist_items', 'article_fields', 'attachments', 'files', 'images', 'changes']) {
      expect([table, count(table)]).toEqual([table, 0])
    }
    expect(store.getTree().articles).toEqual([expect.objectContaining({ id: root, title: 'Team', outageSince: null })])
    expect(store.db.prepare('SELECT content, content_text FROM articles WHERE id = ?').get(root)).toEqual({ content: null, content_text: '' })
    expect(store.hasWikiData()).toBe(false)

    // Aufgaben bleiben vollständig – nur die Verknüpfung zum Artikel fällt weg
    const tasks = store.tasks.getTaskBoard().tasks
    expect(tasks.map((t) => t.title).sort()).toEqual(['Laufwerk vergrößern', 'Ohne Artikel'])
    expect(tasks.find((t) => t.id === task)).toMatchObject({ articleId: null, articleTitle: null, commentCount: 1, attachmentCount: 1 })
    const [attachment] = store.tasks.getTaskAttachments(task)
    expect(new TextDecoder().decode(store.tasks.getTaskAttachmentFile(attachment.id)!.data)).toBe('%PDF Angebot')
    expect(store.listUsers().map((u) => u.username)).toEqual(expect.arrayContaining(['admin', 'Ben']))

    // Nochmals: nichts mehr zu tun
    expect(store.purgeWikiData()).toBe(0)
  })
})

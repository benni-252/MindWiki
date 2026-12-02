// Gemeinsame Typen für Main-Prozess, Preload und Oberfläche.

/** Artikel ohne Inhalt – alles, was die Mind Map braucht. */
export interface ArticleSummary {
  id: number
  parentId: number | null
  title: string
  position: number
  color: string | null
  /** Symbol-ID für den Knoten, siehe src/renderer/src/icons.tsx */
  icon: string | null
  collapsed: boolean
  hasText: boolean
  checkTotal: number
  checkDone: number
  /** Zahl der Anhänge (im eigenen Entwurf: die des Entwurfs) */
  attachmentCount: number
  /** In der Mind Map frei verschoben: Versatz gegenüber der automatischen Anordnung (Unterartikel wandern mit) */
  offsetX: number
  offsetY: number
  /** Beginn einer gemeldeten Störung, null wenn in Betrieb */
  outageSince: string | null
  /** Kurze Notiz zur Störung (Ursache, Ticket …) */
  outageNote: string | null
  /** Letzte protokollierte Änderung (null bei Artikeln aus der Zeit vor dem Verlauf) */
  lastChangeAt: string | null
  lastChangeBy: string | null
  /** Letzte Änderung durch jemand anderen als den aktuellen Nutzer */
  lastOtherChangeAt: string | null
  lastOtherChangeBy: string | null
  /** false: neu angelegt und noch nicht freigegeben (nur bei eingeschalteter Freigabe-Pflicht) */
  approved: boolean
  createdBy: string | null
  /** Offener Änderungsvorschlag (Entwurf) zu diesem Artikel */
  draftId: number | null
  draftBy: string | null
  draftAt: string | null
}

/** Ein Steckbrief-Feld eines Artikels (z. B. „IP-Adresse“ = „10.0.0.5“). */
export interface ArticleField {
  id: number
  articleId: number
  label: string
  value: string
  position: number
}

export interface Article {
  id: number
  parentId: number | null
  title: string
  /** TipTap-Dokument als JSON-String, null wenn noch leer */
  content: string | null
  color: string | null
  collapsed: boolean
  createdAt: string
  updatedAt: string
}

export interface LinkEdge {
  fromId: number
  toId: number
}

/** `articleId` hängt ab von `dependsOnId`: Fällt `dependsOnId` aus, ist `articleId` betroffen. */
export interface DependencyEdge {
  articleId: number
  dependsOnId: number
}

export interface TreeData {
  rootId: number
  articles: ArticleSummary[]
  links: LinkEdge[]
  dependencies: DependencyEdge[]
  /** Neue Artikel und Änderungen müssen von jemand anderem freigegeben werden */
  approvalRequired: boolean
  /** Namen gelöschter Benutzer – ihre Artikel werden gekennzeichnet */
  deletedUsers: string[]
}

/** Unterschiede zwischen einem freigegebenen Artikel und dem Änderungsvorschlag dazu. */
export interface DraftDiff {
  author: string
  since: string
  title: { before: string; after: string } | null
  iconChanged: boolean
  fields: { label: string; before: string | null; after: string | null }[]
  checklists: { title: string; change: 'added' | 'removed' | 'changed'; detail: string[] }[]
  attachments: { name: string; change: 'added' | 'removed' }[]
  text: { before: string; after: string } | null
}

/** Ein angehängtes Dokument (der Inhalt liegt in der Wiki-Datei). */
export interface Attachment {
  id: number
  articleId: number
  name: string
  mime: string
  /** Größe in Byte */
  size: number
  addedBy: string | null
  addedAt: string
}

/** Ergebnis beim Anhängen mehrerer Dateien über den Datei-Dialog */
export interface AttachResult {
  added: number
  /** Nicht angehängte Dateien mit Grund */
  skipped: string[]
}

export interface ChecklistItem {
  id: number
  checklistId: number
  text: string
  position: number
  checked: boolean
  checkedAt: string | null
}

export interface Checklist {
  id: number
  articleId: number
  title: string
  position: number
  items: ChecklistItem[]
}

export interface RunSnapshotItem {
  text: string
  checked: boolean
}

export interface ChecklistRun {
  id: number
  checklistId: number
  completedAt: string
  note: string | null
  snapshot: RunSnapshotItem[]
}

export type ChangeKind =
  | 'create'
  | 'title'
  | 'text'
  | 'icon'
  | 'template'
  | 'field'
  | 'checklist'
  | 'dependency'
  | 'outage'
  | 'move'
  | 'trash'
  | 'approval'
  | 'attachment'

/** Ein Eintrag im Verlauf eines Artikels: wer hat wann was geändert. */
export interface ChangeEntry {
  id: number
  articleId: number
  at: string
  author: string
  kind: ChangeKind
  summary: string
  /** Bei Textänderungen: Die Fassung vor dieser Änderung ist gespeichert und kann angesehen werden. */
  hasVersion: boolean
}

export interface RecentChange extends ChangeEntry {
  title: string
  /** Artikel liegt im Papierkorb */
  deleted: boolean
}

export interface SearchHit {
  id: number
  title: string
  snippet: string
}

export interface TrashEntry {
  id: number
  title: string
  deletedAt: string
  count: number
}

export interface DbInfo {
  path: string
  name: string
  /** Das mitgelieferte Beispiel-Wiki mit erfundenen Daten */
  isSample: boolean
  /** Liegen noch Mind-Map-Daten in der Datei (MindTodo bietet Admins an, sie zu löschen)? */
  hasWikiData: boolean
}

/** admin: verwaltet Benutzer · editor (Bearbeiter): verfasst und gibt frei · author (Mitarbeiter): verfasst */
export type Role = 'admin' | 'editor' | 'author'

export const ROLE_LABEL: Record<Role, string> = { admin: 'Admin', editor: 'Bearbeiter', author: 'Mitarbeiter' }

export interface UserInfo {
  id: number
  username: string
  role: Role
  createdAt: string
  deleted: boolean
}

export interface Session {
  username: string
  role: Role
}

/** Was die Anmeldemaske braucht */
export interface LoginInfo {
  session: Session | null
  /** Admin hat noch das Start-Passwort „admin“ */
  defaultAdminPassword: boolean
  /** Es gibt außer dem Admin noch niemanden (frisches Wiki) */
  onlyAdmin: boolean
  isSample: boolean
  lastUser: string | null
}

/** Stand der Update-Prüfung (GitHub-Releases). */
export interface UpdateState {
  status: 'idle' | 'checking' | 'current' | 'available' | 'downloading' | 'ready' | 'error' | 'unsupported'
  /** Installierte Version */
  current: string
  /** Neue Version, falls vorhanden */
  version?: string
  percent?: number
  /** false: portable Version – nur Download-Seite öffnen */
  canInstall?: boolean
  message?: string
}

/** Artikeltext, der nicht gespeichert werden konnte – auf diesem Rechner aufgehoben. */
export interface UnsavedText {
  /** Artikel, wie er in der Mind Map heißt (zum Öffnen) */
  articleId: number
  /** Wohin der Text gespeichert werden sollte (Artikel oder eigener Entwurf) */
  contentId: number
  title: string
  /** Text als Editor-JSON */
  content: string
  /** Reiner Text (zum Kopieren) */
  text: string
  /** Zeitpunkt (ISO) */
  at: string
}

/** Abfrage von Benutzername und Passwort für einen Firmen-Proxy (bei der Update-Prüfung). */
export interface ProxyPrompt {
  /** Proxy-Server als „host:port“ */
  host: string
  /** Bereich, den der Proxy nennt (oft leer) */
  realm: string
  /** Vorschlag (zuletzt benutzt oder gespeichert) */
  username: string
  /** true: Der Proxy hat die letzte Eingabe abgelehnt */
  failed: boolean
  /** Merken möglich (Verschlüsselung für das Windows-Konto verfügbar) */
  canRemember: boolean
  /** Zählt die Abfragen – jede neue setzt das Formular zurück */
  attempt: number
}

export interface SaveResult {
  /** true, wenn sich Querverweise oder die Text-Markierung geändert haben (Mind Map neu laden) */
  treeChanged: boolean
}

// ---------- Aufgaben (Reiter „Aufgaben“, wie der Planner in Teams) ----------

/** Nicht begonnen · In Bearbeitung · Erledigt */
export type TaskProgress = 'open' | 'active' | 'done'
/** Dringend · Wichtig · Mittel · Niedrig */
export type TaskPriority = 'urgent' | 'important' | 'medium' | 'low'
/** Was die Karte zusätzlich zeigt */
export type TaskPreview = 'notes' | 'checklist' | null

/** Spalte auf dem Board */
export interface TaskBucket {
  id: number
  name: string
  position: number
}

/** Farbige Bezeichnung, gilt für alle Aufgaben */
export interface TaskLabel {
  id: number
  name: string
  /** Farbe, siehe LABEL_COLORS in src/shared/tasks.ts */
  color: string
}

export interface TaskCheckItem {
  id: number
  taskId: number
  text: string
  checked: boolean
  /** Wie es gelöst wurde (beim Abhaken eingegeben); bleibt beim Wieder-Öffnen als Vorschlag stehen */
  solution: string | null
  /** Wer wann abgehakt hat (null, solange offen) */
  checkedBy: string | null
  checkedAt: string | null
  /** Wartet auf etwas (nur offene Punkte); die Begründung ist Pflicht */
  waiting: boolean
  /** Worauf gewartet wird; bleibt nach dem Warten als Vorschlag stehen */
  waitingReason: string | null
  /** Wer wann auf Warten gesetzt hat (null, solange nicht gewartet wird) */
  waitingBy: string | null
  waitingAt: string | null
}

export interface Task {
  id: number
  bucketId: number
  title: string
  notes: string
  progress: TaskProgress
  priority: TaskPriority
  /** Kalendertag „JJJJ-MM-TT“ */
  startDate: string | null
  dueDate: string | null
  /** Verknüpfter Wiki-Artikel */
  articleId: number | null
  /** Titel des verknüpften Artikels; null, wenn er im Papierkorb liegt */
  articleTitle: string | null
  preview: TaskPreview
  position: number
  createdBy: string | null
  createdAt: string
  completedBy: string | null
  completedAt: string | null
  /** Zugewiesene Benutzer (Benutzernamen) */
  assignees: string[]
  labelIds: number[]
  checklist: TaskCheckItem[]
  /** Beim Abhaken eines Punkts der Checkliste nach der Lösung fragen */
  askSolution: boolean
  commentCount: number
  attachmentCount: number
}

/** Angehängte Datei an einer Aufgabe (der Inhalt liegt in der Wiki-Datei) */
export interface TaskAttachment {
  id: number
  taskId: number
  name: string
  mime: string
  /** Größe in Byte */
  size: number
  addedBy: string | null
  addedAt: string
}

export interface TaskComment {
  id: number
  taskId: number
  author: string
  at: string
  text: string
}

export interface TaskUser {
  username: string
  deleted: boolean
}

/** Alles, was der Reiter „Aufgaben“ zeigt (ohne Kommentare) */
export interface TaskBoard {
  buckets: TaskBucket[]
  tasks: Task[]
  labels: TaskLabel[]
  /** Wem Aufgaben zugewiesen werden können (gelöschte nur zur Anzeige) */
  users: TaskUser[]
}

export interface TaskPatch {
  title?: string
  notes?: string
  progress?: TaskProgress
  priority?: TaskPriority
  startDate?: string | null
  dueDate?: string | null
  articleId?: number | null
  preview?: TaskPreview
  askSolution?: boolean
  /** In einen anderen Bucket (dort oben einreihen) */
  bucketId?: number
}

/** Startwerte einer neuen Aufgabe (z. B. beim Anlegen in der Spalte „Dringend“) */
export interface NewTaskOptions {
  progress?: TaskProgress
  priority?: TaskPriority
  dueDate?: string | null
  assignees?: string[]
  articleId?: number | null
}

/** Aufgaben: alle angemeldeten Benutzer dürfen sie anlegen und ändern (ohne Freigabe, ohne Verlauf). */
export interface TaskRpc {
  getTaskBoard(): TaskBoard
  createBucket(name: string): number
  renameBucket(id: number, name: string): void
  moveBucket(id: number, direction: -1 | 1): void
  /** Löscht den Bucket mit all seinen Aufgaben */
  deleteBucket(id: number): void
  /** Neue Aufgabe oben im Bucket; ohne Bucket in den ersten (der notfalls angelegt wird). Liefert die ID. */
  createTask(bucketId: number | null, title: string, options?: NewTaskOptions): number
  updateTask(id: number, patch: TaskPatch): void
  /** In `bucketId` vor `beforeId` einreihen (null: ans Ende) */
  moveTask(id: number, bucketId: number, beforeId: number | null): void
  deleteTask(id: number): void
  /** Kopie mit Checkliste, Bezeichnungen, Zuweisungen und Anhängen (ohne Kommentare); liefert die ID */
  copyTask(id: number): number
  setTaskAssignees(id: number, usernames: string[]): void
  createTaskLabel(name: string, color: string): number
  updateTaskLabel(id: number, name: string, color: string): void
  deleteTaskLabel(id: number): void
  setTaskLabels(taskId: number, labelIds: number[]): void
  addTaskCheckItem(taskId: number, text: string): number
  updateTaskCheckItem(id: number, text: string): void
  /** Abhaken; `solution`: wie es gelöst wurde (Pflicht, wenn die Aufgabe danach fragt) */
  setTaskCheckItemChecked(id: number, checked: boolean, solution?: string | null): void
  /** Auf Warten setzen (Begründung Pflicht, ein abgehakter Punkt wird dabei wieder offen) – null beendet das Warten */
  setTaskCheckItemWaiting(id: number, reason: string | null): void
  deleteTaskCheckItem(id: number): void
  moveTaskCheckItem(id: number, direction: -1 | 1): void
  /** Neueste zuerst */
  getTaskComments(taskId: number): TaskComment[]
  addTaskComment(taskId: number, text: string): number
  /** Nur eigene Kommentare */
  deleteTaskComment(id: number): void
  getTaskAttachments(taskId: number): TaskAttachment[]
  /** Datei anhängen (Ziehen und Ablegen); liefert die Nummer des Anhangs */
  addTaskAttachment(taskId: number, name: string, data: Uint8Array): number
  deleteTaskAttachment(id: number): void
}

export const TASK_METHODS = [
  'getTaskBoard',
  'createBucket',
  'renameBucket',
  'moveBucket',
  'deleteBucket',
  'createTask',
  'updateTask',
  'moveTask',
  'deleteTask',
  'copyTask',
  'setTaskAssignees',
  'createTaskLabel',
  'updateTaskLabel',
  'deleteTaskLabel',
  'setTaskLabels',
  'addTaskCheckItem',
  'updateTaskCheckItem',
  'setTaskCheckItemChecked',
  'setTaskCheckItemWaiting',
  'deleteTaskCheckItem',
  'moveTaskCheckItem',
  'getTaskComments',
  'addTaskComment',
  'deleteTaskComment',
  'getTaskAttachments',
  'addTaskAttachment',
  'deleteTaskAttachment'
] as const satisfies readonly (keyof TaskRpc)[]

/**
 * Alle Funktionen, die der Main-Prozess per IPC anbietet (synchron implementiert).
 * Die Oberfläche sieht sie als Promise-Varianten, siehe WikiApi.
 */
export interface WikiRpc extends TaskRpc {
  getTree(): TreeData
  getArticle(id: number): Article | null
  createArticle(parentId: number, title: string, afterId?: number | null, templateId?: string | null): number
  applyTemplate(id: number, templateId: string): void
  saveArticleContent(id: number, content: string, text: string): SaveResult
  renameArticle(id: number, title: string): void
  setArticleColor(id: number, color: string | null): void
  setArticleIcon(id: number, icon: string | null): void
  setCollapsed(id: number, collapsed: boolean): void
  /** Artikel in der Mind Map frei platzieren (Versatz zur automatischen Anordnung; 0/0 = automatisch) */
  setArticleOffset(id: number, dx: number, dy: number): void
  /** Artikel und alle darunter zurück an ihren automatischen Platz; liefert die Zahl der betroffenen */
  resetArticleLayout(id: number): number
  moveArticle(id: number, newParentId: number): void
  reorderArticle(id: number, direction: -1 | 1): void
  deleteArticle(id: number): void
  search(query: string): SearchHit[]

  addDependency(articleId: number, dependsOnId: number): void
  removeDependency(articleId: number, dependsOnId: number): void
  /** Meldet eine Störung oder ändert ihre Notiz; der Beginn bleibt dabei erhalten. */
  reportOutage(id: number, note: string | null): void
  resolveOutage(id: number): void

  getChanges(articleId: number): ChangeEntry[]
  getRecentChanges(limit: number): RecentChange[]
  /** Änderungen, in denen alle Suchwörter vorkommen (Artikel, Person, Beschreibung, Datum) – neueste zuerst */
  searchChanges(query: string, limit: number): RecentChange[]
  /** Text (TipTap-JSON) vor einer Textänderung */
  getTextVersion(changeId: number): string | null
  restoreTextVersion(changeId: number): void
  /** Name des angemeldeten Benutzers */
  getUserName(): string

  getLoginInfo(): LoginInfo
  login(username: string, password: string): Promise<Session>
  logout(): void
  changePassword(oldPassword: string, newPassword: string): void
  listUsers(): UserInfo[]
  createUser(username: string, password: string, role: Role): number
  setUserRole(id: number, role: Role): void
  resetPassword(id: number, password: string): void
  deleteUser(id: number): void

  /** Entwurf zu einem freigegebenen Artikel beginnen (oder den eigenen weiterführen); liefert seine ID */
  startDraft(id: number): number
  discardDraft(id: number): void
  /** Neuen Artikel oder Änderungsvorschlag freigeben (nicht den eigenen) */
  approve(id: number): void
  reject(id: number, reason: string | null): void
  getDraftDiff(id: number): DraftDiff | null
  setApprovalRequired(on: boolean): void

  listTrash(): TrashEntry[]
  restoreArticle(id: number): void
  purgeArticle(id: number): void
  emptyTrash(): void

  getFields(articleId: number): ArticleField[]
  addField(articleId: number, label: string, value?: string): number
  updateField(id: number, label: string, value: string): void
  deleteField(id: number): void
  moveField(id: number, direction: -1 | 1): void

  getChecklists(articleId: number): Checklist[]
  createChecklist(articleId: number, title: string): number
  renameChecklist(id: number, title: string): void
  deleteChecklist(id: number): void
  moveChecklist(id: number, direction: -1 | 1): void
  addItem(checklistId: number, text: string): number
  updateItemText(id: number, text: string): void
  setItemChecked(id: number, checked: boolean): void
  deleteItem(id: number): void
  moveItem(id: number, direction: -1 | 1): void
  resetChecklist(id: number): void
  completeRun(checklistId: number, note: string | null): void
  getRuns(checklistId: number): ChecklistRun[]
  deleteRun(id: number): void

  saveImage(mime: string, data: Uint8Array): string

  getDbInfo(): DbInfo
  newDb(): Promise<boolean>
  openDb(): Promise<boolean>
  /** Beispiel-Wiki öffnen (beim ersten Mal anlegen) */
  openSampleDb(): Promise<boolean>
  getAttachments(articleId: number): Attachment[]
  /** Datei anhängen (Ziehen und Ablegen); liefert die Nummer des Anhangs */
  addAttachment(articleId: number, name: string, data: Uint8Array): number
  /** Datei-Dialog zum Anhängen (mehrere Dateien möglich) */
  addAttachmentFiles(articleId: number): Promise<AttachResult>
  deleteAttachment(id: number): void
  /** Öffnet eine schreibgeschützte Kopie mit dem passenden Programm */
  openAttachment(id: number): Promise<void>
  /** Speichert eine Kopie; liefert den Pfad oder null (abgebrochen) */
  saveAttachmentAs(id: number): Promise<string | null>
  /** Wie oben, für Anhänge an Aufgaben */
  addTaskAttachmentFiles(taskId: number): Promise<AttachResult>
  openTaskAttachment(id: number): Promise<void>
  saveTaskAttachmentAs(id: number): Promise<string | null>
  /** Artikel als PDF speichern; liefert den Pfad oder null (abgebrochen) */
  exportPdf(id: number): Promise<string | null>
  getUpdateState(): UpdateState
  checkForUpdates(): Promise<UpdateState>
  downloadUpdate(): Promise<void>
  installUpdate(): void
  openReleasePage(): void
  /** Antwort auf die Proxy-Abfrage */
  answerProxyLogin(username: string, password: string, remember: boolean): void
  cancelProxyLogin(): void
  getProxyPrompt(): ProxyPrompt | null
  /** Proxys mit gespeicherter Anmeldung („host:port“) */
  getSavedProxyLogins(): string[]
  forgetProxyLogins(): void
  /** Nicht gespeicherten Text auf diesem Rechner aufheben bzw. wieder entfernen */
  keepUnsaved(text: Omit<UnsavedText, 'at'>): void
  dropUnsaved(contentId: number): void
  listUnsaved(): UnsavedText[]
  /** Die Oberfläche fragt vor dem Beenden noch nach – nicht nach 3 Sekunden zwangsweise schließen */
  holdClose(): void
  backupDb(): Promise<string | null>
  /** Nur Admin: Sicherung anlegen, dann alle Mind-Map-Daten löschen (Aufgaben bleiben) */
  purgeWikiData(): { articles: number; backup: string }
  revealDb(): void
  confirmClose(): void
}

export const RPC_METHODS = [
  'getTree',
  'getArticle',
  'createArticle',
  'applyTemplate',
  'saveArticleContent',
  'renameArticle',
  'setArticleColor',
  'setArticleIcon',
  'setCollapsed',
  'setArticleOffset',
  'resetArticleLayout',
  'moveArticle',
  'reorderArticle',
  'deleteArticle',
  'search',
  'addDependency',
  'removeDependency',
  'reportOutage',
  'resolveOutage',
  'getChanges',
  'getRecentChanges',
  'searchChanges',
  'getTextVersion',
  'restoreTextVersion',
  'getUserName',
  'getLoginInfo',
  'login',
  'logout',
  'changePassword',
  'listUsers',
  'createUser',
  'setUserRole',
  'resetPassword',
  'deleteUser',
  'startDraft',
  'discardDraft',
  'approve',
  'reject',
  'getDraftDiff',
  'setApprovalRequired',
  'listTrash',
  'restoreArticle',
  'purgeArticle',
  'emptyTrash',
  'getFields',
  'addField',
  'updateField',
  'deleteField',
  'moveField',
  'getChecklists',
  'createChecklist',
  'renameChecklist',
  'deleteChecklist',
  'moveChecklist',
  'addItem',
  'updateItemText',
  'setItemChecked',
  'deleteItem',
  'moveItem',
  'resetChecklist',
  'completeRun',
  'getRuns',
  'deleteRun',
  'saveImage',
  'getDbInfo',
  'newDb',
  'openDb',
  'openSampleDb',
  'exportPdf',
  'getAttachments',
  'addAttachment',
  'addAttachmentFiles',
  'deleteAttachment',
  'openAttachment',
  'saveAttachmentAs',
  'addTaskAttachmentFiles',
  'openTaskAttachment',
  'saveTaskAttachmentAs',
  'getUpdateState',
  'checkForUpdates',
  'downloadUpdate',
  'installUpdate',
  'openReleasePage',
  'answerProxyLogin',
  'cancelProxyLogin',
  'getProxyPrompt',
  'getSavedProxyLogins',
  'forgetProxyLogins',
  'keepUnsaved',
  'dropUnsaved',
  'listUnsaved',
  'holdClose',
  'backupDb',
  'purgeWikiData',
  'revealDb',
  'confirmClose',
  ...TASK_METHODS
] as const satisfies readonly (keyof WikiRpc)[]

// Bricht die Typprüfung, wenn eine Methode in RPC_METHODS fehlt.
type MissingRpc = Exclude<keyof WikiRpc, (typeof RPC_METHODS)[number]>
export const rpcComplete: MissingRpc extends never ? true : MissingRpc = true

/** Ereignisse vom Main-Prozess an die Oberfläche (Menü, Schließen). */
export type MenuAction =
  | 'purge-wiki'
  | 'new-db'
  | 'open-db'
  | 'backup-db'
  | 'reveal-db'
  | 'search'
  | 'trash'
  | 'outages'
  | 'changes'
  | 'logout'
  | 'change-password'
  | 'users'
  | 'approvals'
  | 'sample-db'
  | 'check-updates'
  | 'export-pdf'
  | 'save'
  | 'toggle-links'
  | 'auto-layout'
  | 'fit'
  | 'show-map'
  | 'show-tasks'
  | 'shortcuts'
  | 'about'

export type WikiEvent =
  | { type: 'menu'; action: MenuAction }
  | { type: 'request-close' }
  /** Jemand anderes hat die geöffnete Wiki-Datei geändert */
  | { type: 'external-change' }
  | { type: 'update'; state: UpdateState }
  /** Proxy verlangt eine Anmeldung (null: Abfrage schließen) */
  | { type: 'proxy-login'; prompt: ProxyPrompt | null }

type Promisify<T> = {
  [K in keyof T]: T[K] extends (...args: infer A) => infer R ? (...args: A) => Promise<Awaited<R>> : never
}

export type WikiApi = Promisify<WikiRpc> & {
  onEvent(listener: (event: WikiEvent) => void): () => void
}

export const IMAGE_SCHEME = 'wikiimg'
export const imageUrl = (id: number): string => `${IMAGE_SCHEME}://img/${id}`
export const IMAGE_URL_PATTERN = /wikiimg:\/\/img\/(\d+)/g

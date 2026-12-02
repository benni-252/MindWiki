/**
 * Mind Map eingeblendet? Der Hauptprozess hängt „?wiki=1“ an die Seite, wenn MINDTODO_WIKI=1 gesetzt ist
 * (siehe src/main/features.ts). Ohne: MindTodo zeigt nur die Aufgaben.
 */
export const WIKI = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('wiki') === '1'

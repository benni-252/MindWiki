/**
 * MindTodo zeigt nur die Aufgaben. Die Mind Map (das frühere MindWiki) ist ausgeblendet; ihr Code bleibt
 * erhalten und lässt sich mit MINDTODO_WIKI=1 wieder einblenden – so laufen auch die Tests der Wiki-Funktionen.
 */
export const WIKI_ENABLED = process.env.MINDTODO_WIKI === '1'

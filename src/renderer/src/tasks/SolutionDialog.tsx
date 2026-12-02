import { Check, Lightbulb } from 'lucide-react'
import { useEffect, useState } from 'react'
import { TASK_LIMITS } from '../../../shared/tasks'
import { Modal } from '../dialogs/Modal'
import { useWiki } from '../store'

/** „Wie wurde es gelöst?“ – erscheint beim Abhaken, wenn die Aufgabe danach fragt. */
export function SolutionDialog(): React.JSX.Element | null {
  const request = useWiki((s) => s.solutionRequest)
  const [text, setText] = useState('')

  useEffect(() => {
    if (request) setText(request.initial)
  }, [request])

  if (!request) return null
  const value = text.trim()
  const submit = (): void => {
    if (value) request.resolve(value)
  }

  return (
    <Modal
      title="Wie wurde es gelöst?"
      onClose={() => request.resolve(null)}
      className="solution-modal"
      footer={
        <>
          <button className="btn" onClick={() => request.resolve(null)}>
            Abbrechen
          </button>
          <button className="btn btn-primary" disabled={!value} onClick={submit}>
            <Check size={14} /> Abhaken
          </button>
        </>
      }
    >
      <p className="solution-item">
        <Lightbulb size={16} />
        <strong>{request.item}</strong>
      </p>
      <textarea
        className="solution-text"
        autoFocus
        rows={4}
        value={text}
        maxLength={TASK_LIMITS.solution}
        placeholder="Kurz beschreiben, was du gemacht hast – z. B. Ursache, Lösung, wer geholfen hat"
        aria-label="Lösung"
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault()
            submit()
          }
        }}
      />
      <p className="muted small">
        Die Lösung steht danach in den Details unter dem Punkt. <kbd>Strg+Enter</kbd> hakt ab.
      </p>
    </Modal>
  )
}

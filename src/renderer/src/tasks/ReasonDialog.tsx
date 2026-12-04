import { Check, Hourglass, Lightbulb } from 'lucide-react'
import { useEffect, useState } from 'react'
import { TASK_LIMITS } from '../../../shared/tasks'
import { Modal } from '../dialogs/Modal'
import { useWiki, type ReasonKind } from '../store'
import { LinkButtons, openLinkOnCtrlClick } from './LinkedText'

const TEXTS: Record<
  ReasonKind,
  { title: string; label: string; placeholder: string; confirm: string; hint: string; max: number }
> = {
  solution: {
    title: 'Wie wurde es gelöst?',
    label: 'Lösung',
    placeholder: 'Kurz beschreiben, was du gemacht hast – z. B. Ursache, Lösung, wer geholfen hat',
    confirm: 'Abhaken',
    hint: 'Die Lösung steht danach in den Details unter dem Punkt.',
    max: TASK_LIMITS.solution
  },
  waiting: {
    title: 'Worauf wird gewartet?',
    label: 'Begründung',
    placeholder: 'Kurz begründen – z. B. Lieferung eines Ersatzteils, Rückruf vom Dienstleister, Freigabe durch …',
    confirm: 'Auf Warten setzen',
    hint: 'Die Begründung steht danach in den Details unter dem Punkt.',
    max: TASK_LIMITS.waiting
  }
}

/** Begründung für einen Punkt der Checkliste: wie er gelöst wurde (beim Abhaken) oder worauf er wartet. */
export function ReasonDialog(): React.JSX.Element | null {
  const request = useWiki((s) => s.reasonRequest)
  const [text, setText] = useState('')

  useEffect(() => {
    if (request) setText(request.initial)
  }, [request])

  if (!request) return null
  const t = TEXTS[request.kind]
  const value = text.trim()
  const submit = (): void => {
    if (value) request.resolve(value)
  }

  return (
    <Modal
      title={t.title}
      onClose={() => request.resolve(null)}
      className={`reason-modal ${request.kind}`}
      footer={
        <>
          <button className="btn" onClick={() => request.resolve(null)}>
            Abbrechen
          </button>
          <button className="btn btn-primary" disabled={!value} onClick={submit}>
            {request.kind === 'solution' ? <Check size={14} /> : <Hourglass size={14} />} {t.confirm}
          </button>
        </>
      }
    >
      <p className="reason-item">
        {request.kind === 'solution' ? <Lightbulb size={16} /> : <Hourglass size={16} />}
        <strong>{request.item}</strong>
      </p>
      <textarea
        className="reason-text"
        autoFocus
        rows={4}
        value={text}
        maxLength={t.max}
        placeholder={t.placeholder}
        aria-label={t.label}
        title="Strg+Klick auf einen Link öffnet ihn im Browser"
        onChange={(e) => setText(e.target.value)}
        onClick={openLinkOnCtrlClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault()
            submit()
          }
        }}
      />
      <LinkButtons text={text} label={`Links in der ${t.label}`} />
      <p className="muted small">
        {t.hint} Links darin lassen sich im Browser öffnen. <kbd>Strg+Enter</kbd> bestätigt.
      </p>
    </Modal>
  )
}

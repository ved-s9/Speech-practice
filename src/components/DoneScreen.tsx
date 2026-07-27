import { CATEGORY_LABELS, type Topic } from '../types'

type DoneScreenProps = {
  topic: Topic
  durationMinutes: number
  endedEarly: boolean
  onNewTopic: () => void
  onBackToSetup: () => void
}

export function DoneScreen({
  topic,
  durationMinutes,
  endedEarly,
  onNewTopic,
  onBackToSetup,
}: DoneScreenProps) {
  return (
    <div className="screen done-screen">
      <header className="screen__header">
        <p className="eyebrow">{endedEarly ? 'Session ended' : "Time's up"}</p>
        <h1>Well done</h1>
        <p className="screen__subtitle">
          You spoke for {endedEarly ? 'part of' : 'the full'} {durationMinutes}-minute session.
        </p>
      </header>

      <article className="topic-card topic-card--summary">
        <p className="topic-card__label">{CATEGORY_LABELS[topic.category]}</p>
        <p className="topic-card__prompt">{topic.prompt}</p>
      </article>

      <p className="reflection-note">
        Reflect on structure, clarity, facts, and confidence before your next round.
      </p>

      <div className="action-row">
        <button type="button" className="btn btn--primary" onClick={onNewTopic}>
          New topic
        </button>
        <button type="button" className="btn btn--secondary" onClick={onBackToSetup}>
          Change settings
        </button>
      </div>
    </div>
  )
}

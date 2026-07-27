import { useCallback } from 'react'
import { CATEGORY_LABELS, type Topic } from '../types'
import { Timer } from './Timer'
import { useTimer } from '../hooks/useTimer'

type SpeakingScreenProps = {
  topic: Topic
  durationMinutes: number
  onComplete: () => void
  onEndEarly: () => void
}

export function SpeakingScreen({
  topic,
  durationMinutes,
  onComplete,
  onEndEarly,
}: SpeakingScreenProps) {
  const totalSeconds = durationMinutes * 60

  const handleComplete = useCallback(() => {
    onComplete()
  }, [onComplete])

  const { remainingSeconds, isRunning, progress, toggle } = useTimer({
    totalSeconds,
    autoStart: true,
    onComplete: handleComplete,
  })

  return (
    <div className="screen speaking-screen">
      <header className="screen__header">
        <p className="eyebrow">{CATEGORY_LABELS[topic.category]}</p>
        <h1>Your topic</h1>
      </header>

      <article className="topic-card">
        <p className="topic-card__prompt">{topic.prompt}</p>
      </article>

      <Timer
        remainingSeconds={remainingSeconds}
        totalSeconds={totalSeconds}
        progress={progress}
      />

      <div className="action-row">
        <button type="button" className="btn btn--secondary" onClick={toggle}>
          {isRunning ? 'Pause' : 'Resume'}
        </button>
        <button type="button" className="btn btn--danger" onClick={onEndEarly}>
          End early
        </button>
      </div>
    </div>
  )
}

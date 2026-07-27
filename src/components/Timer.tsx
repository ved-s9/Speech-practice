import type { CSSProperties } from 'react'

type TimerProps = {
  remainingSeconds: number
  totalSeconds: number
  progress: number
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export function Timer({ remainingSeconds, totalSeconds, progress }: TimerProps) {
  const isLowTime = remainingSeconds > 0 && remainingSeconds <= 30
  const isFinished = remainingSeconds <= 0

  return (
    <div className="timer" aria-live="polite">
      <div
        className={`timer__ring ${isLowTime ? 'timer__ring--warning' : ''} ${isFinished ? 'timer__ring--finished' : ''}`}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={totalSeconds}
        aria-valuenow={totalSeconds - remainingSeconds}
        style={{ '--progress': `${progress * 100}%` } as CSSProperties}
      >
        <span className="timer__display">{formatTime(remainingSeconds)}</span>
      </div>
      <p className="timer__label">
        {isFinished ? 'Time is up' : isLowTime ? 'Less than 30 seconds left' : 'Speaking time remaining'}
      </p>
    </div>
  )
}

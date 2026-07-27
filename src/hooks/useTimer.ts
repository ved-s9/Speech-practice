import { useCallback, useEffect, useRef, useState } from 'react'

type UseTimerOptions = {
  totalSeconds: number
  autoStart?: boolean
  onComplete?: () => void
}

export function useTimer({ totalSeconds, autoStart = false, onComplete }: UseTimerOptions) {
  const [remainingSeconds, setRemainingSeconds] = useState(totalSeconds)
  const [isRunning, setIsRunning] = useState(autoStart)
  const endTimeRef = useRef<number | null>(null)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  const reset = useCallback((seconds: number = totalSeconds) => {
    setRemainingSeconds(seconds)
    setIsRunning(false)
    endTimeRef.current = null
  }, [totalSeconds])

  const start = useCallback(() => {
    endTimeRef.current = Date.now() + remainingSeconds * 1000
    setIsRunning(true)
  }, [remainingSeconds])

  const pause = useCallback(() => {
    setIsRunning(false)
    endTimeRef.current = null
  }, [])

  const resume = useCallback(() => {
    endTimeRef.current = Date.now() + remainingSeconds * 1000
    setIsRunning(true)
  }, [remainingSeconds])

  const toggle = useCallback(() => {
    if (isRunning) {
      pause()
    } else {
      resume()
    }
  }, [isRunning, pause, resume])

  useEffect(() => {
    setRemainingSeconds(totalSeconds)
    setIsRunning(autoStart)
    endTimeRef.current = autoStart ? Date.now() + totalSeconds * 1000 : null
  }, [totalSeconds, autoStart])

  useEffect(() => {
    if (!isRunning) return

    const tick = () => {
      if (!endTimeRef.current) return

      const nextRemaining = Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000))
      setRemainingSeconds(nextRemaining)

      if (nextRemaining <= 0) {
        setIsRunning(false)
        endTimeRef.current = null
        onCompleteRef.current?.()
      }
    }

    tick()
    const intervalId = window.setInterval(tick, 250)

    return () => window.clearInterval(intervalId)
  }, [isRunning])

  const progress = totalSeconds > 0 ? (totalSeconds - remainingSeconds) / totalSeconds : 0

  return {
    remainingSeconds,
    isRunning,
    progress,
    start,
    pause,
    resume,
    toggle,
    reset,
  }
}

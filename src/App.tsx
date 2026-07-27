import { useCallback, useMemo, useState } from 'react'
import { DoneScreen } from './components/DoneScreen'
import { SetupScreen } from './components/SetupScreen'
import { SpeakingScreen } from './components/SpeakingScreen'
import { getRandomTopic } from './data/topics'
import type { AppScreen, SessionSettings, Topic } from './types'
import { loadSettings, saveSettings } from './utils/storage'

function App() {
  const [screen, setScreen] = useState<AppScreen>('setup')
  const [settings, setSettings] = useState<SessionSettings>(() => loadSettings())
  const [currentTopic, setCurrentTopic] = useState<Topic | null>(null)
  const [lastTopicId, setLastTopicId] = useState<string | null>(null)
  const [endedEarly, setEndedEarly] = useState(false)

  const pickTopic = useCallback(() => {
    const excludeIds = lastTopicId ? [lastTopicId] : []
    const topic = getRandomTopic(settings.categories, excludeIds)
    setCurrentTopic(topic)
    setLastTopicId(topic.id)
    return topic
  }, [lastTopicId, settings.categories])

  const updateSettings = useCallback((nextSettings: SessionSettings) => {
    setSettings(nextSettings)
    saveSettings(nextSettings)
  }, [])

  const handleStart = useCallback(() => {
    pickTopic()
    setEndedEarly(false)
    setScreen('speaking')
  }, [pickTopic])

  const handleComplete = useCallback(() => {
    setEndedEarly(false)
    setScreen('done')
  }, [])

  const handleEndEarly = useCallback(() => {
    setEndedEarly(true)
    setScreen('done')
  }, [])

  const handleNewTopic = useCallback(() => {
    pickTopic()
    setEndedEarly(false)
    setScreen('speaking')
  }, [pickTopic])

  const handleBackToSetup = useCallback(() => {
    setScreen('setup')
  }, [])

  const content = useMemo(() => {
    if (screen === 'setup') {
      return (
        <SetupScreen
          settings={settings}
          onSettingsChange={updateSettings}
          onStart={handleStart}
        />
      )
    }

    if (screen === 'speaking' && currentTopic) {
      return (
        <SpeakingScreen
          topic={currentTopic}
          durationMinutes={settings.durationMinutes}
          onComplete={handleComplete}
          onEndEarly={handleEndEarly}
        />
      )
    }

    if (screen === 'done' && currentTopic) {
      return (
        <DoneScreen
          topic={currentTopic}
          durationMinutes={settings.durationMinutes}
          endedEarly={endedEarly}
          onNewTopic={handleNewTopic}
          onBackToSetup={handleBackToSetup}
        />
      )
    }

    return (
      <SetupScreen
        settings={settings}
        onSettingsChange={updateSettings}
        onStart={handleStart}
      />
    )
  }, [
    screen,
    settings,
    currentTopic,
    endedEarly,
    updateSettings,
    handleStart,
    handleComplete,
    handleEndEarly,
    handleNewTopic,
    handleBackToSetup,
  ])

  return <main className="app">{content}</main>
}

export default App

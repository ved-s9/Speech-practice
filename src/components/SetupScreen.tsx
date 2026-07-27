import {
  ALL_CATEGORIES,
  CATEGORY_LABELS,
  DURATION_PRESETS,
  type SessionSettings,
  type TopicCategory,
} from '../types'

type SetupScreenProps = {
  settings: SessionSettings
  onSettingsChange: (settings: SessionSettings) => void
  onStart: () => void
}

export function SetupScreen({ settings, onSettingsChange, onStart }: SetupScreenProps) {
  const toggleCategory = (category: TopicCategory) => {
    const hasCategory = settings.categories.includes(category)
    const categories = hasCategory
      ? settings.categories.filter((item) => item !== category)
      : [...settings.categories, category]

    onSettingsChange({ ...settings, categories })
  }

  const setDuration = (minutes: number) => {
    onSettingsChange({ ...settings, durationMinutes: minutes })
  }

  const canStart = settings.categories.length > 0

  return (
    <div className="screen setup-screen">
      <header className="screen__header">
        <p className="eyebrow">CDS & Engineering Speech Practice</p>
        <h1>Prepare your impromptu talk</h1>
        <p className="screen__subtitle">
          Pick a duration, choose topic areas, and speak on a random prompt.
        </p>
      </header>

      <section className="card">
        <h2>Speaking duration</h2>
        <div className="chip-group" role="group" aria-label="Duration presets">
          {DURATION_PRESETS.map((minutes) => (
            <button
              key={minutes}
              type="button"
              className={`chip ${settings.durationMinutes === minutes ? 'chip--active' : ''}`}
              onClick={() => setDuration(minutes)}
            >
              {minutes} min
            </button>
          ))}
        </div>

        <label className="field">
          <span>Custom duration (1–15 minutes)</span>
          <input
            type="number"
            min={1}
            max={15}
            value={settings.durationMinutes}
            onChange={(event) => {
              const value = Number(event.target.value)
              if (!Number.isNaN(value)) {
                setDuration(Math.min(15, Math.max(1, value)))
              }
            }}
          />
        </label>
      </section>

      <section className="card">
        <h2>Topic categories</h2>
        <div className="category-grid">
          {ALL_CATEGORIES.map((category) => (
            <label key={category} className="category-option">
              <input
                type="checkbox"
                checked={settings.categories.includes(category)}
                onChange={() => toggleCategory(category)}
              />
              <span>{CATEGORY_LABELS[category]}</span>
            </label>
          ))}
        </div>
      </section>

      <button type="button" className="btn btn--primary" onClick={onStart} disabled={!canStart}>
        Start speaking
      </button>
    </div>
  )
}

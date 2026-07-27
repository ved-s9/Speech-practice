import { ALL_CATEGORIES, type SessionSettings, type TopicCategory } from '../types'

const STORAGE_KEY = 'cds-speech-practice-settings'

const DEFAULT_SETTINGS: SessionSettings = {
  durationMinutes: 2,
  categories: [...ALL_CATEGORIES],
}

function isTopicCategory(value: string): value is TopicCategory {
  return ALL_CATEGORIES.includes(value as TopicCategory)
}

export function loadSettings(): SessionSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS

    const parsed = JSON.parse(raw) as Partial<SessionSettings>
    const durationMinutes =
      typeof parsed.durationMinutes === 'number' &&
      parsed.durationMinutes >= 1 &&
      parsed.durationMinutes <= 15
        ? parsed.durationMinutes
        : DEFAULT_SETTINGS.durationMinutes

    const categories = Array.isArray(parsed.categories)
      ? parsed.categories.filter(isTopicCategory)
      : DEFAULT_SETTINGS.categories

    return {
      durationMinutes,
      categories: categories.length > 0 ? categories : [...ALL_CATEGORIES],
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function saveSettings(settings: SessionSettings): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
}

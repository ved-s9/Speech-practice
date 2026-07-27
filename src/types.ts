export type TopicCategory =
  | 'general_science'
  | 'elementary_math'
  | 'engineering'
  | 'defense_gk'
  | 'history_geography'
  | 'current_affairs'

export type Topic = {
  id: string
  prompt: string
  category: TopicCategory
  difficulty?: 'easy' | 'medium' | 'hard'
}

export type AppScreen = 'setup' | 'speaking' | 'done'

export type SessionSettings = {
  durationMinutes: number
  categories: TopicCategory[]
}

export const ALL_CATEGORIES: TopicCategory[] = [
  'general_science',
  'elementary_math',
  'engineering',
  'defense_gk',
  'history_geography',
  'current_affairs',
]

export const CATEGORY_LABELS: Record<TopicCategory, string> = {
  general_science: 'General Science',
  elementary_math: 'Elementary Mathematics',
  engineering: 'Engineering Science',
  defense_gk: 'Defense & Military GK',
  history_geography: 'History & Geography',
  current_affairs: 'Current Affairs',
}

export const DURATION_PRESETS = [1, 2, 3, 5] as const

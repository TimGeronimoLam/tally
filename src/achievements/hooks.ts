import { useLiveQuery } from 'dexie-react-hooks'
import { useMemo } from 'react'
import { EMPTY_SOCIAL, readSocialStats } from '../challenges/social.ts'
import {
  useAllEntries,
  useArchivedExercises,
  useExercises,
  useUnlockedAchievements,
} from '../db/hooks.ts'
import { useT } from '../i18n/index.ts'
import { formatMonthYear } from '../lib/format.ts'
import {
  ACHIEVEMENTS,
  achievementContext,
  type Achievement,
} from './definitions.ts'

/** An achievement with its text resolved for the active language. */
export interface AchievementStatus extends Omit<
  Achievement,
  'title' | 'description' | 'progress'
> {
  title: string
  unlockedAt: number | null
  /** Unlock month, progress note, or description. */
  caption: string
}

export interface AchievementsView {
  items: AchievementStatus[]
  unlockedCount: number
  total: number
  /** Id of the most recent unlock, for highlighting. */
  latestId: string | null
  loading: boolean
}

/** Live status of every achievement for the badge grid. */
export function useAchievements(): AchievementsView {
  const t = useT()
  const entries = useAllEntries()
  const exercises = useExercises()
  const archived = useArchivedExercises()
  const unlocked = useUnlockedAchievements()
  const social = useLiveQuery(readSocialStats, [])

  return useMemo(() => {
    const ctx = achievementContext(
      entries ?? [],
      [...(exercises ?? []), ...(archived ?? [])],
      social ?? EMPTY_SOCIAL,
    )
    const when = new Map((unlocked ?? []).map((u) => [u.id, u.unlockedAt]))
    const items: AchievementStatus[] = ACHIEVEMENTS.map(
      ({ title, description, progress, ...a }) => {
        const unlockedAt = when.get(a.id) ?? null
        const caption =
          unlockedAt !== null
            ? formatMonthYear(unlockedAt)
            : (progress?.(ctx, t) ?? description(t))
        return { ...a, title: title(t), unlockedAt, caption }
      },
    )
    const latest = items.reduce<AchievementStatus | null>(
      (best, a) =>
        a.unlockedAt !== null &&
        (best === null || a.unlockedAt > best.unlockedAt!)
          ? a
          : best,
      null,
    )
    return {
      items,
      unlockedCount: when.size,
      total: ACHIEVEMENTS.length,
      latestId: latest?.id ?? null,
      // Until the exercises are in, timed entries would count as reps.
      loading:
        entries === undefined ||
        unlocked === undefined ||
        exercises === undefined ||
        archived === undefined,
    }
  }, [t, entries, exercises, archived, unlocked, social])
}

import { useState } from 'react'
import type { BuiltinExercise } from '../../db/index.ts'
import { useT } from '../../i18n/index.ts'
import { cn } from '../../lib/cn.ts'
import {
  Button,
  Card,
  CheckIcon,
  ChevronRightIcon,
  PlayCircleIcon,
  SectionLabel,
  Sheet,
} from '../ui/index.ts'
import { ExerciseFigure } from './ExerciseFigure.tsx'

export interface ExerciseGuideSheetProps {
  /** The exercise to explain; the sheet shows the last one while closing. */
  exercise: BuiltinExercise | null
  open: boolean
  onClose: () => void
}

/**
 * How to do a built-in exercise: an animated figure, the steps, what makes
 * a rep count (the standard a challenge is held to), form tips and an
 * easier option. Custom exercises have no guide.
 */
export function ExerciseGuideSheet({
  exercise,
  open,
  onClose,
}: ExerciseGuideSheetProps) {
  const t = useT()
  // Keep the content while the sheet slides away after `exercise` clears.
  const [shown, setShown] = useState(exercise)
  if (exercise && exercise !== shown) setShown(exercise)
  if (!shown) return null
  const g = t.guide.exercises[shown]

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={g.title}
      className="max-h-[92dvh]"
    >
      {/* Scrolls on short screens; Done stays in view below it. */}
      <div className="-mx-5 -my-1 flex min-h-0 touch-pan-y flex-col overflow-y-auto overscroll-contain px-5 py-1 *:shrink-0">
        <div className="rounded-card bg-surface px-4 py-3">
          <ExerciseFigure exercise={shown} className="mx-auto max-w-[360px]" />
        </div>
        <p className="pt-3 text-[15px] leading-relaxed text-muted">
          {g.summary}
        </p>

        <SectionLabel className="pt-5">{t.guide.steps}</SectionLabel>
        <ol className="flex flex-col gap-3">
          {g.steps.map((step, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-snug">
              <span
                aria-hidden="true"
                className="flex size-6 shrink-0 items-center justify-center rounded-full bg-surface-2 text-[13px] font-semibold tabular-nums"
              >
                {i + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>

        <Card className="mt-5 flex flex-col gap-1 rounded-l-none border-l-4 border-accent-text px-4 py-3">
          <span className="text-[13px] font-semibold text-accent-text">
            {t.guide.counts}
          </span>
          <span className="text-[15px] leading-snug">{g.counts}</span>
        </Card>

        <SectionLabel className="pt-5">{t.guide.tips}</SectionLabel>
        <ul className="flex flex-col gap-2.5">
          {g.tips.map((tip, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-snug">
              <CheckIcon
                size={18}
                className="mt-0.5 shrink-0 text-accent-text"
              />
              <span>{tip}</span>
            </li>
          ))}
        </ul>

        <p className="pt-5 text-[13px] leading-relaxed text-muted">
          <span className="font-semibold text-fg">{t.guide.easier}</span>{' '}
          {g.easier}
        </p>
      </div>
      <Button variant="secondary" fullWidth onClick={onClose}>
        {t.guide.done}
      </Button>
    </Sheet>
  )
}

/** Small text button that opens the guide: "▷ How to do pushups". */
export function ExerciseGuideLink({
  exercise,
  onClick,
  className,
}: {
  exercise: BuiltinExercise
  onClick: () => void
  className?: string
}) {
  const t = useT()
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'pressable inline-flex min-h-9 items-center gap-1.5 text-[13px] font-medium text-accent-text',
        className,
      )}
    >
      <PlayCircleIcon size={18} />
      {t.guide.exercises[exercise].title}
    </button>
  )
}

/** A card with a still of the figure that opens the guide. */
export function ExerciseGuideCard({
  exercise,
  onClick,
}: {
  exercise: BuiltinExercise
  onClick: () => void
}) {
  const t = useT()
  const g = t.guide.exercises[exercise]
  return (
    <button
      type="button"
      onClick={onClick}
      className="pressable flex w-full items-center gap-3 rounded-card border-[1.5px] border-border p-3 text-left"
    >
      <span className="flex h-12 w-20 shrink-0 items-center rounded-[10px] bg-surface px-1.5">
        <ExerciseFigure exercise={exercise} animate={false} detail={false} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[15px] font-semibold">{g.title}</span>
        <span className="truncate text-[13px] text-muted">{g.counts}</span>
      </span>
      <ChevronRightIcon size={20} className="shrink-0 text-faint" />
    </button>
  )
}

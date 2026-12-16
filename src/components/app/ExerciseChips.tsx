import type { Exercise } from '../../db/index.ts'
import { useT } from '../../i18n/index.ts'
import { Chip, ChipRow, IconButton, PlusIcon } from '../ui/index.ts'

export interface ExerciseChipsProps {
  exercises: Exercise[]
  selectedId: string | null
  onSelect: (id: string) => void
  /** Tapping the already-selected chip. */
  onEdit: (exercise: Exercise) => void
  onAdd: () => void
}

/** Exercise picker row with a trailing "+" to add one. */
export function ExerciseChips({
  exercises,
  selectedId,
  onSelect,
  onEdit,
  onAdd,
}: ExerciseChipsProps) {
  const t = useT()
  return (
    <ChipRow>
      {exercises.map((ex) => {
        const selected = ex.id === selectedId
        return (
          <Chip
            key={ex.id}
            selected={selected}
            title={selected ? t.log.tapAgainToEdit : undefined}
            // A click focuses the chip; Enter after typing still logs to
            // it. Other chips keep Enter, which selects them.
            data-keypad-enter={selected || undefined}
            onClick={() => (selected ? onEdit(ex) : onSelect(ex.id))}
          >
            {ex.name}
          </Chip>
        )
      })}
      <IconButton
        variant="outline"
        aria-label={t.log.addExercise}
        // Focus returns here after adding an exercise; Enter after typing
        // an amount should log it, not open another sheet.
        data-keypad-enter
        onClick={onAdd}
      >
        <PlusIcon size={20} />
      </IconButton>
    </ChipRow>
  )
}

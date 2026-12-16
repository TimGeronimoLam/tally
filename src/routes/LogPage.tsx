import { useEffect, useRef, useState } from 'react'
import { evaluateAchievements } from '../achievements/index.ts'
import {
  DayEntriesSheet,
  ExerciseChips,
  ExerciseGuideLink,
  ExerciseGuideSheet,
  ExerciseSheet,
  InstallBanner,
  WhatsNewBanner,
} from '../components/app/index.ts'
import {
  BigNumber,
  Button,
  ChevronRightIcon,
  Gutter,
  Keypad,
  Screen,
  ScreenHeader,
  useNumericKeypad,
} from '../components/ui/index.ts'
import {
  META_KEYS,
  addExercise,
  archiveExercise,
  deleteEntryOrCopy,
  logEntry,
  setMeta,
  updateExercise,
  useExercises,
  useSelectedExercise,
  useTodayEntries,
  type Exercise,
} from '../db/index.ts'
import { useT } from '../i18n/index.ts'
import { formatHeaderDate, formatNumber, unitLabel } from '../lib/format.ts'
import { haptic } from '../lib/haptics.ts'
import { useToast } from '../lib/toast.ts'

type SheetState =
  { mode: 'closed' } | { mode: 'add' } | { mode: 'edit'; exercise: Exercise }

export function LogPage() {
  const t = useT()
  const toast = useToast()
  const exercises = useExercises()
  const selected = useSelectedExercise(exercises)
  const todayEntries = useTodayEntries(selected?.id)
  const todayTotal = todayEntries.reduce((sum, e) => sum + e.amount, 0)
  const [sheet, setSheet] = useState<SheetState>({ mode: 'closed' })
  const [guideOpen, setGuideOpen] = useState(false)
  const [todayOpen, setTodayOpen] = useState(false)
  const guide = selected?.builtin ?? null

  // Enter on a physical keyboard submits; the ref avoids a hook ordering cycle.
  const submitRef = useRef<() => void>(() => {})
  const keypad = useNumericKeypad({
    maxDigits: 4,
    keyboard: true,
    onSubmit: () => submitRef.current(),
  })

  const canLog = selected !== null && keypad.number > 0

  async function log() {
    if (!selected || keypad.number <= 0) return
    const n = keypad.number
    haptic('confirm')
    const entry = await logEntry(selected.id, n)
    keypad.clear()
    toast({
      message: t.log.logged(formatNumber(n), unitLabel(selected, t)),
      action: {
        label: t.log.undo,
        onClick: () => void deleteEntryOrCopy(entry),
      },
    })
    for (const a of await evaluateAchievements()) {
      toast({ message: t.log.achievementUnlocked(a.title(t)), queue: true })
    }
  }
  useEffect(() => {
    submitRef.current = log
  })

  function select(id: string) {
    void setMeta(META_KEYS.lastExerciseId, id)
  }

  async function saveSheet(name: string, unit: string) {
    if (sheet.mode === 'add') {
      const ex = await addExercise(name, unit)
      select(ex.id)
    } else if (sheet.mode === 'edit') {
      await updateExercise(sheet.exercise.id, { name, unit })
    }
    setSheet({ mode: 'closed' })
  }

  async function archive() {
    if (sheet.mode !== 'edit') return
    await archiveExercise(sheet.exercise.id)
    setSheet({ mode: 'closed' })
    toast({ message: t.exerciseSheet.archived(sheet.exercise.name) })
  }

  if (!exercises) return null

  return (
    <Screen>
      <ScreenHeader title={t.log.title} meta={formatHeaderDate()} />

      <Gutter className="flex flex-col gap-2 pt-3 empty:hidden">
        <WhatsNewBanner />
        <InstallBanner />
      </Gutter>

      <Gutter className="pt-4">
        <ExerciseChips
          exercises={exercises}
          selectedId={selected?.id ?? null}
          onSelect={select}
          onEdit={(exercise) => setSheet({ mode: 'edit', exercise })}
          onAdd={() => setSheet({ mode: 'add' })}
        />
        {guide && (
          <ExerciseGuideLink
            exercise={guide}
            onClick={() => setGuideOpen(true)}
            className="mt-1"
          />
        )}
      </Gutter>

      <div className="flex flex-1 flex-col items-center justify-center px-5">
        {selected ? (
          <BigNumber
            value={keypad.value || '0'}
            placeholder={!keypad.value}
            unit={unitLabel(selected, t)}
          />
        ) : (
          <p className="text-[15px] text-muted">{t.log.addExerciseHint}</p>
        )}
      </div>

      {selected && (
        <>
          <Gutter className="pb-3">
            {/* Opens today's entries, where each one can be deleted. */}
            <button
              type="button"
              // Not `disabled`: the sheet returns focus here on close, even when
              // its last entry was just deleted.
              aria-disabled={todayEntries.length === 0}
              aria-haspopup="dialog"
              aria-description={
                todayEntries.length > 0 ? t.entries.show : undefined
              }
              onClick={() => todayEntries.length > 0 && setTodayOpen(true)}
              className="pressable -mx-2 flex w-[calc(100%+1rem)] items-center justify-between rounded-control px-2 py-1 text-left text-[15px] text-fg"
            >
              <span className="text-muted">{t.log.today}</span>
              <span className="flex items-center gap-1 font-semibold">
                {formatNumber(todayTotal)} {unitLabel(selected, t)}
                {todayEntries.length > 0 && (
                  <ChevronRightIcon size={16} className="text-faint" />
                )}
              </span>
            </button>
          </Gutter>
          <Gutter className="pb-3">
            <Button
              size="lg"
              fullWidth
              disabled={!canLog}
              onClick={log}
              data-keypad-enter
            >
              {t.log.logButton}
            </Button>
          </Gutter>
          <Keypad onKey={keypad.press} className="px-3 pb-2.5" />
        </>
      )}

      <ExerciseSheet
        key={sheet.mode === 'edit' ? sheet.exercise.id : sheet.mode}
        open={sheet.mode !== 'closed'}
        exercise={sheet.mode === 'edit' ? sheet.exercise : null}
        onSave={saveSheet}
        onArchive={sheet.mode === 'edit' ? archive : undefined}
        onClose={() => setSheet({ mode: 'closed' })}
      />
      {selected && (
        <DayEntriesSheet
          open={todayOpen}
          title={t.log.today}
          entries={todayEntries}
          exercises={[selected]}
          onClose={() => setTodayOpen(false)}
        />
      )}
      <ExerciseGuideSheet
        exercise={guide}
        open={guideOpen && guide !== null}
        onClose={() => setGuideOpen(false)}
      />
    </Screen>
  )
}

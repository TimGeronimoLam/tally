import { useEffect, useMemo, useRef, useState } from 'react'
import { deleteEntry, restoreEntry } from '../../db/entries.ts'
import type { Entry, Exercise } from '../../db/types.ts'
import { useT } from '../../i18n/index.ts'
import { cn } from '../../lib/cn.ts'
import { formatNumber, formatTime, unitLabel } from '../../lib/format.ts'
import { haptic } from '../../lib/haptics.ts'
import { Button, IconButton, ListGroup, Sheet, TrashIcon } from '../ui/index.ts'

export interface DayEntriesSheetProps {
  open: boolean
  /** Heading, e.g. "Today" or "Sun, 12 Oct". */
  title: string
  /** Live entries to list; deleted ones drop out as the query updates. */
  entries: Entry[]
  /** Names and units for the entries; include archived exercises. */
  exercises: Exercise[]
  onClose: () => void
}

/**
 * One day's entries, newest first, each with a delete button. Deleting is
 * a soft delete. The row stays in place, struck through, with Undo until
 * the sheet closes: a toast would sit behind the sheet, out of reach.
 */
export function DayEntriesSheet({
  open,
  title,
  entries,
  exercises,
  onClose,
}: DayEntriesSheetProps) {
  const t = useT()
  // Deleted while the sheet is open; they keep their row for Undo.
  const [removed, setRemoved] = useState<Entry[]>([])
  const [prevOpen, setPrevOpen] = useState(open)
  if (open !== prevOpen) {
    setPrevOpen(open)
    if (open) setRemoved([])
  }
  // Focus follows a row's button as it swaps between delete and Undo.
  const focusId = useRef<string | null>(null)
  const list = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const id = focusId.current
    if (!id) return
    focusId.current = null
    list.current
      ?.querySelector<HTMLElement>(`[data-entry="${CSS.escape(id)}"] button`)
      ?.focus()
  })

  const byId = useMemo(
    () => new Map(exercises.map((x) => [x.id, x])),
    [exercises],
  )
  const removedIds = useMemo(() => new Set(removed.map((e) => e.id)), [removed])
  const rows = useMemo(() => {
    const live = entries.filter((e) => !removedIds.has(e.id))
    return [...live, ...removed].sort((a, b) => b.loggedAt - a.loggedAt)
  }, [entries, removed, removedIds])

  function label(e: Entry): string {
    const exercise = byId.get(e.exerciseId)
    return exercise ? unitLabel(exercise, t) : ''
  }

  async function remove(e: Entry) {
    haptic('tap')
    focusId.current = e.id
    setRemoved((r) => [...r, e])
    await deleteEntry(e.id)
  }

  async function undo(e: Entry) {
    focusId.current = e.id
    await restoreEntry(e.id)
    setRemoved((r) => r.filter((x) => x.id !== e.id))
  }

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={title}
      className="max-h-[92dvh]"
    >
      {rows.length === 0 ? (
        <p className="py-2 text-[15px] text-muted">{t.entries.empty}</p>
      ) : (
        <div
          ref={list}
          className="-mx-5 flex min-h-0 touch-pan-y flex-col overflow-y-auto overscroll-contain px-5"
        >
          <ListGroup className="shrink-0">
            {rows.map((e) => {
              const gone = removedIds.has(e.id)
              const amount = formatNumber(e.amount)
              const time = formatTime(e.loggedAt)
              return (
                <div
                  key={e.id}
                  data-entry={e.id}
                  className="flex h-[52px] items-center gap-3 border-b border-surface-2 pr-1 pl-4 text-[15px] last:border-b-0"
                >
                  <span className="w-14 shrink-0 text-[13px] text-muted tabular-nums">
                    {time}
                  </span>
                  <span
                    className={cn(
                      'min-w-0 flex-1 truncate',
                      gone && 'text-faint line-through',
                    )}
                  >
                    <span className={cn(!gone && 'font-semibold')}>
                      {amount}
                    </span>{' '}
                    {label(e)}
                  </span>
                  {gone ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={t.entries.undo(amount, label(e), time)}
                      onClick={() => void undo(e)}
                      className="mr-1"
                    >
                      {t.log.undo}
                    </Button>
                  ) : (
                    <IconButton
                      aria-label={t.entries.delete(amount, label(e), time)}
                      onClick={() => void remove(e)}
                      className="text-muted"
                    >
                      <TrashIcon size={20} />
                    </IconButton>
                  )}
                </div>
              )
            })}
          </ListGroup>
        </div>
      )}
      <p role="status" aria-live="polite" className="sr-only">
        {removed.length > 0 &&
          t.entries.deleted(
            formatNumber(removed[removed.length - 1].amount),
            label(removed[removed.length - 1]),
          )}
      </p>
    </Sheet>
  )
}

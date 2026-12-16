import { useEffect, useMemo, useRef, useState } from 'react'
import { deleteEntry, logCopyOf } from '../../db/entries.ts'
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
  /** Live entries to list; a delete or an Undo shows up through them. */
  entries: Entry[]
  /** Names and units for the entries; include archived exercises. */
  exercises: Exercise[]
  onClose: () => void
}

/**
 * One day's entries, newest first, each with a delete button. A delete is
 * written at once; the row stays in place, struck through, with Undo until
 * the sheet closes (a toast would sit behind the sheet, out of reach).
 *
 * Undo logs a copy of the entry (same exercise, amount and time) instead of
 * clearing `deletedAt`: sync keeps the latest delete, so once the delete
 * had synced, a restored entry would be deleted again by the next pull.
 * A new entry is plain append-only data and syncs like any other.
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
  const [error, setError] = useState<string | null>(null)
  // What screen readers hear after a delete or an Undo.
  const [announcement, setAnnouncement] = useState('')
  const [prevOpen, setPrevOpen] = useState(open)
  if (open !== prevOpen) {
    setPrevOpen(open)
    if (open) {
      setRemoved([])
      setError(null)
      setAnnouncement('')
    }
  }
  // Rows with a write in flight; a second tap on them is ignored.
  const busy = useRef(new Set<string>())

  // Focus follows a row's button as it swaps between delete and Undo
  // (after Undo, to the copy's row once the live query shows it).
  const focusId = useRef<string | null>(null)
  const list = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const id = focusId.current
    if (!id) return
    const button = list.current?.querySelector<HTMLElement>(
      `[data-entry="${CSS.escape(id)}"] button`,
    )
    if (!button) return
    focusId.current = null
    button.focus()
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
    if (busy.current.has(e.id)) return
    busy.current.add(e.id)
    haptic('tap')
    setError(null)
    try {
      // The row turns into Undo only once the delete is written, so an
      // Undo never races the delete it undoes.
      await deleteEntry(e.id)
      focusId.current = e.id
      setRemoved((r) => [...r, e])
      setAnnouncement(t.entries.deleted(formatNumber(e.amount), label(e)))
    } catch {
      setError(t.entries.couldNotDelete)
    } finally {
      busy.current.delete(e.id)
    }
  }

  async function undo(e: Entry) {
    if (busy.current.has(e.id)) return
    busy.current.add(e.id)
    setError(null)
    try {
      const copy = await logCopyOf(e)
      focusId.current = copy.id
      setRemoved((r) => r.filter((x) => x.id !== e.id))
      setAnnouncement(t.entries.restored(formatNumber(e.amount), label(e)))
    } catch {
      setError(t.entries.couldNotUndo)
    } finally {
      busy.current.delete(e.id)
    }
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
      {error && (
        <p role="alert" className="text-[13px] text-danger">
          {error}
        </p>
      )}
      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </Sheet>
  )
}

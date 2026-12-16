import { endOfDay, startOfDay } from '../lib/date.ts'
import { uuid } from '../lib/uuid.ts'
import { notifyLocalChange } from '../lib/localChanges.ts'
import { db } from './db.ts'
import type { Entry } from './types.ts'

export async function logEntry(
  exerciseId: string,
  amount: number,
  loggedAt = Date.now(),
): Promise<Entry> {
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error('amount must be a positive number')
  }
  const entry: Entry = {
    id: uuid(),
    exerciseId,
    amount,
    loggedAt,
    createdAt: Date.now(),
  }
  await db.entries.add(entry)
  notifyLocalChange()
  return entry
}

/** Soft delete; used by Undo. */
export async function deleteEntry(id: string): Promise<void> {
  await db.entries.update(id, { deletedAt: Date.now(), syncedAt: undefined })
  notifyLocalChange()
}

/**
 * Undoes a delete by logging a copy: same amount and time, under the
 * exercise the entry is in now (sync may have moved it to a merged one).
 * Unlike clearing `deletedAt`, this survives a delete that already synced.
 */
export async function logCopyOf(entry: Entry): Promise<Entry> {
  const current = await db.entries.get(entry.id)
  const exerciseId = current?.exerciseId ?? entry.exerciseId
  return logEntry(exerciseId, entry.amount, entry.loggedAt)
}

/**
 * Deletes `entry`, or, when it is already deleted, the live copy an Undo in
 * the day sheet logged in its place (same exercise, time and amount). For
 * an Undo that may outlive the entry's id, like the toast after logging.
 */
export async function deleteEntryOrCopy(entry: Entry): Promise<void> {
  const current = await db.entries.get(entry.id)
  if (current && current.deletedAt == null) return deleteEntry(entry.id)
  // Sync may since have moved the entry (and its copy) to a merged exercise.
  const exerciseId = current?.exerciseId ?? entry.exerciseId
  const copy = await db.entries
    .where('[exerciseId+loggedAt]')
    .equals([exerciseId, entry.loggedAt])
    .filter((e) => e.deletedAt == null && e.amount === entry.amount)
    .first()
  if (copy) await deleteEntry(copy.id)
}

/**
 * Undoes a soft delete locally. Only safe before the delete has synced:
 * sync keeps the latest `deletedAt`, so a pulled delete wins over this.
 * To undo a delete that may have synced, log a copy of the entry instead.
 */
export async function restoreEntry(id: string): Promise<void> {
  await db.entries.update(id, { deletedAt: undefined, syncedAt: undefined })
  notifyLocalChange()
}

/** Live entries (not soft-deleted) for one exercise on the local day containing `at`. */
export function entriesForDay(exerciseId: string, at = Date.now()) {
  return db.entries
    .where('[exerciseId+loggedAt]')
    .between(
      [exerciseId, startOfDay(at)],
      [exerciseId, endOfDay(at)],
      true,
      false,
    )
    .filter((e) => e.deletedAt == null)
}

export async function totalForDay(
  exerciseId: string,
  at = Date.now(),
): Promise<number> {
  const rows = await entriesForDay(exerciseId, at).toArray()
  return rows.reduce((sum, e) => sum + e.amount, 0)
}

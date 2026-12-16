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

/** Soft-deletes several entries in one transaction: all or none. */
export async function deleteEntries(ids: string[]): Promise<void> {
  if (ids.length === 0) return
  const deletedAt = Date.now()
  await db.transaction('rw', db.entries, async () => {
    for (const id of ids) {
      await db.entries.update(id, { deletedAt, syncedAt: undefined })
    }
  })
  notifyLocalChange()
}

/**
 * Undoes a soft delete locally. Only safe before the delete has synced:
 * sync keeps the latest `deletedAt`, so a pulled delete wins over this.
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

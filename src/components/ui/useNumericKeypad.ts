import { useCallback, useEffect, useState } from 'react'
import type { KeypadKey } from './Keypad.tsx'

export interface NumericKeypadOptions {
  maxDigits?: number
  /** Also accept digits / Backspace from a physical keyboard. */
  keyboard?: boolean
  /**
   * Called on Enter when `keyboard` is on and focus is on the page, or,
   * with an amount typed, on the keypad or an element marked
   * `data-keypad-enter`.
   */
  onSubmit?: () => void
}

/** State for a Keypad: the digit string being entered plus press/clear. */
export function useNumericKeypad({
  maxDigits = 4,
  keyboard = false,
  onSubmit,
}: NumericKeypadOptions = {}) {
  const [value, setValue] = useState('')

  const press = useCallback(
    (key: KeypadKey) => {
      setValue((v) => {
        if (key === 'delete') return v.slice(0, -1)
        if (v.length >= maxDigits) return v
        return v === '0' ? key : v + key
      })
    },
    [maxDigits],
  )

  const clear = useCallback(() => setValue(''), [])

  useEffect(() => {
    if (!keyboard) return
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return
      // While a sheet is open, keys belong to it, not the keypad behind it
      // (wherever focus is: tabbing past a sheet's last control reaches body).
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return
      if (/^[0-9]$/.test(e.key)) press(e.key as KeypadKey)
      else if (e.key === 'Backspace') press('delete')
      else if (e.key === 'Enter') {
        // Enter logs from the page itself, the keypad, or a control marked
        // `data-keypad-enter` (the Log button, the selected exercise chip, +).
        // Any other focused control (Today, a tab, the toast's Undo) gets
        // its own Enter, and so does every control while nothing is typed.
        const control = target && target !== document.body
        if (
          control &&
          (value === '' ||
            !target.closest('[data-keypad], [data-keypad-enter]'))
        )
          return
        onSubmit?.()
      } else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [keyboard, press, onSubmit, value])

  return { value, number: Number(value || '0'), press, clear }
}

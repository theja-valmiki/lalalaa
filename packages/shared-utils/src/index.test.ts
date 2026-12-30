import { it, expect } from 'vitest'
import { nonBlank, formatCurrency, formatDate } from './index'
it('uses Indian defaults across midnight', () => {
  expect(formatDate(new Date('2025-12-31T20:00:00Z'))).toContain('2026')
  expect(formatCurrency(123456)).toContain('1,23,456')
  expect(nonBlank(' ')).toBe(false)
})

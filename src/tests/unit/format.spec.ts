import { describe, it, expect } from 'vitest'
import { formatNumber, formatPercent, formatDateTime } from '@/utils/format'

describe('format utils', () => {
  it('formatNumber formats small numbers with locale', () => {
    expect(formatNumber(1234)).toBe('1,234')
  })

  it('formatNumber formats large numbers in 万', () => {
    expect(formatNumber(12345)).toBe('1.23万')
  })

  it('formatNumber formats very large numbers in 亿', () => {
    expect(formatNumber(123456789)).toBe('1.23亿')
  })

  it('formatPercent formats percentage', () => {
    expect(formatPercent(99.5)).toBe('99.5%')
  })

  it('formatDateTime returns formatted string', () => {
    const result = formatDateTime(new Date('2024-01-01T12:00:00'))
    expect(result).toBe('2024-01-01 12:00:00')
  })
})

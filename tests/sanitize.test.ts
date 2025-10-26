import { describe, expect, test } from 'vitest'
import { sanitizeHostname } from '../src/sanitize'

describe('sanitizeHostname', () => {
  test('converts to lowercase', () => {
    expect(sanitizeHostname('MyProject')).toBe('myproject')
  })

  test('replaces spaces with hyphens', () => {
    expect(sanitizeHostname('Mon Site Laravel')).toBe('mon-site-laravel')
  })

  test('replaces underscores with hyphens', () => {
    expect(sanitizeHostname('My_Project_2024')).toBe('my-project-2024')
  })

  test('removes special characters', () => {
    expect(sanitizeHostname('Test@Site#123')).toBe('testsite123')
  })

  test('trims leading and trailing hyphens', () => {
    expect(sanitizeHostname('__test__')).toBe('test')
  })

  test('collapses consecutive hyphens', () => {
    expect(sanitizeHostname('my---project')).toBe('my-project')
  })

  test('returns null for empty result', () => {
    expect(sanitizeHostname('!!!')).toBeNull()
  })

  test('returns null for string too long', () => {
    const longString = 'a'.repeat(64)
    expect(sanitizeHostname(longString)).toBeNull()
  })

  test('accepts valid 63 character string', () => {
    const validString = 'a'.repeat(63)
    expect(sanitizeHostname(validString)).toBe(validString)
  })

  test('trims hyphens correctly', () => {
    expect(sanitizeHostname('-test')).toBe('test')
    expect(sanitizeHostname('test-')).toBe('test')
  })

  test('handles mixed alphanumeric correctly', () => {
    expect(sanitizeHostname('Project123')).toBe('project123')
  })
})

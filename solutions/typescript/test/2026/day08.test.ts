import { describe, expect, it } from 'vitest'
import { part1, part2 } from '../../src/2026/day08'
import { readInput } from '../util/readTestInput'

const input = await readInput(2026, 8)

describe('Day 08', () => {
  describe('Part 1', () => {
    it('Returns dceacbed', async () => {
      expect(part1(input)).toBe('dceacbed')
    })
  })

  describe('Part 2', () => {
    it('Returns edebcaac', async () => {
      expect(part2(input)).toBe('edebcaac')
    })
  })
})

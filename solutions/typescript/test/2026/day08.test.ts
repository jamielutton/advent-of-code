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

/*
 * Calculate n where T(n) is biggest triangular number <= target index - 5
 * Calculate T(n)
 * calculate distance from largestTriangularNumberBelow, d = index - 5 - T(n)
 * return character at 2 * T(n) - (5 - d)
 * */

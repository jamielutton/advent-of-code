import { describe, expect, it } from 'vitest'
import { part1, part2 } from '../../src/2026/day07'
import { readInput } from '../util/readTestInput'

const input = await readInput(2026, 7)

describe('Day 07', () => {
  describe('Part 1', () => {
    it('Returns 10185,13797', async () => {
      expect(part1(input)).toEqual([10185, 13797])
    })
  })

  describe.skip('Part 2', () => {
    it('Returns 0', async () => {
      expect(part2(input)).toBe(0)
    })
  })
})

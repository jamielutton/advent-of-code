import { describe, expect, it } from 'vitest'
import { part1, part2 } from '../../src/2026/day01'
import { readInput } from '../util/readTestInput'

const input = await readInput(2026, 1)

describe('Day 01', () => {
  describe('Part 1', () => {
    it('Returns 186276', async () => {
      expect(part1(input)).toBe(186276)
    })
  })

  describe('Part 2', () => {
    it('Returns 193050', async () => {
      expect(part2(input)).toBe(193050)
    })
  })
})

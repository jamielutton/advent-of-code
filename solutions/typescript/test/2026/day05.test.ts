import { describe, expect, it } from 'vitest'
import { part1, part2 } from '../../src/2026/day05'
import { readInput } from '../util/readTestInput'

const input = await readInput(2026, 5)

describe('Day 05', () => {
  describe('Part 1', () => {
    it('Returns 4268', async () => {
      expect(part1(input)).toBe(4268)
    })
  })

  describe('Part 2', () => {
    it('Returns 35332647', async () => {
      expect(part2(input)).toBe(35332647)
    })
  }, 30_000)
})

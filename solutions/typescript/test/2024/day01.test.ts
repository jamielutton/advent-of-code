import { describe, expect, it } from 'vitest'
import { part1, part2 } from '../../src/2024/day01'
import { readInput } from '../util/readTestInput'

const input = await readInput(2024, 1)

describe('Day 01', () => {
  describe('Part 1', () => {
    it('Returns 11', async () => {
      expect(part1(input)).toBe(11)
    })
  })

  describe('Part 2', () => {
    it('Returns 0', async () => {
      expect(part2(input)).toBe(31)
    })
  })
})

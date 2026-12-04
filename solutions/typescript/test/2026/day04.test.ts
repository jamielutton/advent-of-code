import { describe, expect, it } from 'vitest'
import { part1, part2, shortestSequence } from '../../src/2026/day04'
import { readInput } from '../util/readTestInput'

describe('Day 04', () => {
  describe('shortestSequence', () => {
    describe.each([
      ['rgbrgbrgbr', 'rgb'],
      ['?rv', 'vr'],
      ['o??v???y', 'oryvr'],
      ['??bg?v??', 'rvbg'],
      ['??b?????', 'b'],
      ['???', 'r'],
      ['????ro?o', 'ro'],
    ])('Given an input of %s', (input: string, expected: string) => {
      it(`Returns ${expected}`, async () => {
        expect(shortestSequence(input)).toBe(expected)
      })
    })
  })

  describe('Part 1', () => {
    it('Returns 16', async () => {
      const input = await readInput(2026, 4, 1)
      expect(part1(input)).toBe(16)
    })
  })

  describe('Part 2', () => {
    it('Returns 16', async () => {
      const input = await readInput(2026, 4, 2)
      expect(part2(input)).toBe(16)
    })
  })
})

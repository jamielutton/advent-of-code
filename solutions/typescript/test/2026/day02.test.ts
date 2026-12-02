import { describe, expect, it } from 'vitest'
import { part1, part2 } from '../../src/2026/day02'

// const input = await readInput(2026, 1)

describe('Day 01', () => {
  describe('Part 1', () => {
    describe.each([
      ['obbvb', 16],
      ['roygbv', 11],
      ['vbgyor', 30],
      ['vvvvvv', 35],
    ])('Given an input of %s', (input: string, expected: number) => {
      it(`Returns ${expected}`, async () => {
        expect(part1(input)).toBe(expected)
      })
    })
  })

  describe('Part 2', () => {
    describe.each([
      ['rybryb', 32],
      ['vrvbvg', 33],
      ['groovyyoyo', 55],
      ['roygbvroygbvroygbv', 103],
    ])('Given an input of %s', (input: string, expected: number) => {
      it(`Returns ${expected}`, async () => {
        expect(part2(input)).toBe(expected)
      })
    })
  })
})

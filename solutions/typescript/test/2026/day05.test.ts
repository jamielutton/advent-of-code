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
      // expect(part2('[7] [oct] [bksp]')).toBe(35332647)

      // const current = 9998
      // const newNumber = current / 10 < 1
      //     ? 0
      //     : Number(current.toString().split('').slice(0, -1).join(''))
      // console.log(newNumber)
      // console.log(current / 10 < 1)
      // console.log(current.toString())
      // console.log(current.toString().split(''))
      // console.log(current.toString().split('').slice(0, -1))
    })
  }, 30_000)
})

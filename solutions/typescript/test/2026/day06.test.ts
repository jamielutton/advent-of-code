import { describe, expect, it } from 'vitest'
import { part1, part2 } from '../../src/2026/day06'
import { readInput } from '../util/readTestInput'

const input = await readInput(2026, 6)

describe('Day 06', () => {
  describe('Part 1', () => {
    it('Returns 6', async () => {
      expect(part1(input)).toBe(6)
    })
  })

  // Structure thus far has assumed that constraints of example and constraints of real input are the same, with only
  // the input file differing. In order to get this test to pass, replace CONSTRAINTS in day06.ts with:
  // const CONSTRAINTS: Constraint[] = [
  //     {
  //         id: 1,
  //         requiredCoordinates: [11, 20]
  //     },
  //     {
  //         id: 2,
  //         requiredCoordinates: [10, 22]
  //     },
  //     {
  //         id: 3,
  //         requiredCoordinates: [12, 20]
  //     },
  // ]
  // and replace:
  // const coordinatesOfTarget = findCoordinatesInGrid(orientation, 2026)
  // with:
  // const coordinatesOfTarget = findCoordinatesInGrid(orientation, 7)
  describe.skip('Part 2', () => {
    it('Returns 0', async () => {
      expect(part2(input)).toBe(0)
    })
  })
})

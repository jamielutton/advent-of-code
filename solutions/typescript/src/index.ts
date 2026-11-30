import { readInput } from './util/readInput.ts'

type Solution = {
  part1: (input: string) => number
  part2: (input: string) => number
}

const [yearArg, dayArg] = process.argv.slice(2)

const year = Number(yearArg)
const day = Number(dayArg)

if (!Number.isInteger(year) || year < 2015) {
  throw new Error('Year must be 2015 or later')
}

if (!Number.isInteger(day) || day < 1 || day > 25) {
  throw new Error('Day must be between 1 and 25')
}

const solutionFile = `./${year}/day${String(day).padStart(2, '0')}.ts`
const input = await readInput(year, day)

let solution: Solution
try {
  solution = await import(solutionFile)
} catch {
  throw new Error(`Could not find file ${solutionFile}`)
}

console.log(`\n🎄 Advent of Code ${year} - Day ${day}`)
console.log('--------------------------------')

console.time('Execution')

console.log('Part 1:', solution.part1(input))
console.log('Part 2:', solution.part2(input))

console.timeEnd('Execution')

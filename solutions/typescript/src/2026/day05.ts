export function part1(input: string): number {
  const instructions = input
    .split(' ')
    .map((instruction) => parseInstruction(instruction))
  const possibleValues = getPossibleNumbers(0, instructions, 3)
  return [...possibleValues].reduce((acc, curr) => acc + curr)
}

export function part2(input: string): number {
  return 0
}

function getPossibleNumbers(
  current: number,
  instructions: Instruction[],
  remainingPresses: number
): Set<number> {
  const possibleNumbers = new Set<number>([0])

  for (const instruction of instructions) {
    const newNumber = instruction.apply(current)
    possibleNumbers.add(newNumber)
    if (remainingPresses - 1 > 0) {
      getPossibleNumbers(newNumber, instructions, remainingPresses - 1).forEach(
        (num) => possibleNumbers.add(num)
      )
    }
  }

  return possibleNumbers
}

interface Instruction {
  apply: (current: number) => number
}

class AppendInstruction implements Instruction {
  private readonly value: number

  constructor(value: number) {
    this.value = value
  }

  apply(current: number): number {
    return current === 0 ? this.value : Number(`${current}${this.value}`)
  }
}

class MultiplyInstruction implements Instruction {
  private readonly by: number

  constructor(by: number) {
    this.by = by
  }

  apply(current: number): number {
    return current * this.by
  }
}

class DivideInstruction implements Instruction {
  private readonly by: number

  constructor(by: number) {
    this.by = by
  }

  apply(current: number): number {
    return Math.floor(current / this.by)
  }
}

class ChangeInstruction implements Instruction {
  private readonly from: number
  private readonly to: number

  constructor(from: number, to: number) {
    this.from = from
    this.to = to
  }

  apply(current: number): number {
    return Number(
      current.toString().replaceAll(this.from.toString(), this.to.toString())
    )
  }
}

class OctInstruction implements Instruction {
  constructor() {}

  apply(current: number): number {
    return Number(current.toString(8))
  }
}

class BackspaceInstruction implements Instruction {
  constructor() {}

  apply(current: number): number {
    return current / 10 < 1
      ? 0
      : Number(current.toString().split('').slice(0, -1))
  }
}

function parseInstruction(instruction: string): Instruction {
  if (instruction.match(/\[\d]/)) {
    return new AppendInstruction(Number(instruction[1]))
  }

  if (instruction.match(/\[\*\d]/)) {
    return new MultiplyInstruction(Number(instruction[2]))
  }

  if (instruction.match(/\[\/\d]/)) {
    return new DivideInstruction(Number(instruction[2]))
  }

  if (instruction.match(/\[\d->\d]/)) {
    return new ChangeInstruction(Number(instruction[1]), Number(instruction[4]))
  }

  if (instruction === '[oct]') {
    return new OctInstruction()
  }

  if (instruction === '[bksp]') {
    return new BackspaceInstruction()
  }

  throw new Error('Invalid instruction')
}

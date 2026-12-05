export function part1(input: string): number {
  const instructions = input
    .split(' ')
    .map((instruction) => parseInstruction(instruction))

  const possibleValues = new Set([0])
  addPossibleNumbers(possibleValues, 0, instructions, {
    type: 'LIMITED_PRESSES',
    remainingPresses: 3,
  })

  return [...possibleValues].reduce((acc, curr) => acc + curr)
}

export function part2(input: string): number {
  const instructions = input
    .split(' ')
    .map((instruction) => parseInstruction(instruction))

  const possibleValues = new Set([0])
  addPossibleNumbers(possibleValues, 0, instructions, {
    type: 'DIGIT_DISPLAY_LIMIT',
    maxDigits: 4,
  })

  return [...possibleValues].reduce((acc, curr) => acc + curr)
}

function addPossibleNumbers(
  observed: Set<number>,
  current: number,
  instructions: Instruction[],
  restriction:
    | {
        type: 'LIMITED_PRESSES'
        remainingPresses: number
      }
    | {
        type: 'DIGIT_DISPLAY_LIMIT'
        maxDigits: number
      }
): void {
  if (restriction.type === 'LIMITED_PRESSES') {
    for (const instruction of instructions) {
      const newNumber = instruction.apply(current)
      observed.add(newNumber)
      if (restriction.remainingPresses - 1 > 0) {
        addPossibleNumbers(observed, newNumber, instructions, {
          type: 'LIMITED_PRESSES',
          remainingPresses: restriction.remainingPresses - 1,
        })
      }
    }
  } else {
    for (const instruction of instructions) {
      const newNumber = instruction.apply(current)
      if (
        newNumber.toString().length > restriction.maxDigits ||
        observed.has(newNumber)
      ) {
        continue
      } else {
        observed.add(newNumber)
        addPossibleNumbers(observed, newNumber, instructions, restriction)
      }
    }
  }
}

interface Instruction {
  readonly command: string
  apply: (current: number) => number
}

class AppendInstruction implements Instruction {
  readonly command = 'append'
  private readonly value: number

  constructor(value: number) {
    this.value = value
  }

  apply(current: number): number {
    return current === 0 ? this.value : Number(`${current}${this.value}`)
  }
}

class MultiplyInstruction implements Instruction {
  readonly command = 'multiply'
  private readonly by: number

  constructor(by: number) {
    this.by = by
  }

  apply(current: number): number {
    return current * this.by
  }
}

class DivideInstruction implements Instruction {
  readonly command = 'divide'
  private readonly by: number

  constructor(by: number) {
    this.by = by
  }

  apply(current: number): number {
    return Math.floor(current / this.by)
  }
}

class ChangeInstruction implements Instruction {
  readonly command = 'change'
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
  readonly command = 'oct'

  constructor() {}

  apply(current: number): number {
    return Number(current.toString(8))
  }
}

class BackspaceInstruction implements Instruction {
  readonly command = 'backspace'

  constructor() {}

  apply(current: number): number {
    return current / 10 < 1
      ? 0
      : Number(current.toString().split('').slice(0, -1).join(''))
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

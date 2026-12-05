type Instruction =
  | {
      command: 'append'
      value: number
    }
  | {
      command: 'multiply'
      by: number
    }
  | {
      command: 'divide'
      by: number
    }
  | {
      command: 'change'
      from: number
      to: number
    }
  | {
      command: 'oct'
    }
  | {
      command: 'backspace'
    }

function parseInstruction(instruction: string): Instruction {
  if (instruction.match(/\[\d]/)) {
    return {
      command: 'append',
      value: Number(instruction[1]),
    }
  }

  if (instruction.match(/\[\*\d]/)) {
    return {
      command: 'multiply',
      by: Number(instruction[2]),
    }
  }

  if (instruction.match(/\[\/\d]/)) {
    return {
      command: 'divide',
      by: Number(instruction[2]),
    }
  }

  if (instruction.match(/\[\d->\d]/)) {
    return {
      command: 'change',
      from: Number(instruction[1]),
      to: Number(instruction[4]),
    }
  }

  if (instruction === '[oct]') {
    return {
      command: 'oct',
    }
  }

  if (instruction === '[bksp]') {
    return {
      command: 'backspace',
    }
  }

  throw new Error('Invalid instruction')
}

function applyInstruction(current: number, instruction: Instruction): number {
  switch (instruction.command) {
    case 'append':
      return current === 0
        ? instruction.value
        : Number(`${current}${instruction.value}`)
    case 'multiply':
      return current * instruction.by
    case 'divide':
      return Math.floor(current / instruction.by)
    case 'change':
      return Number(
        current
          .toString()
          .replaceAll(instruction.from.toString(), instruction.to.toString())
      )
    case 'oct':
      return Number(current.toString(8))
    case 'backspace':
      return current / 10 < 1
        ? 0
        : Number(current.toString().split('').slice(0, -1))
  }
}

interface Instruction2 {
  // command: 'append' | 'multiply' | 'divide' | 'change' | 'oct' | 'backspace'
  apply: (current: number) => number
}

class AppendInstruction implements Instruction2 {
  private readonly value: number

  constructor(value: number) {
    this.value = value
  }

  apply(current: number): number {
    return current === 0 ? this.value : Number(`${current}${this.value}`)
  }
}

class MultiplyInstruction implements Instruction2 {
  private readonly by: number

  constructor(by: number) {
    this.by = by
  }

  apply(current: number): number {
    return current * this.by
  }
}

class DivideInstruction implements Instruction2 {
  private readonly by: number

  constructor(by: number) {
    this.by = by
  }

  apply(current: number): number {
    return Math.floor(current / this.by)
  }
}

class ChangeInstruction implements Instruction2 {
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

class OctInstruction implements Instruction2 {
  constructor() {}

  apply(current: number): number {
    return Number(current.toString(8))
  }
}

class BackspaceInstruction implements Instruction2 {
  constructor() {}

  apply(current: number): number {
    return current / 10 < 1
      ? 0
      : Number(current.toString().split('').slice(0, -1))
  }
}

function parseInstruction2(instruction: string): Instruction2 {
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

function getPossibleNumbers(
  current: number,
  instructions: Instruction2[],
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

export function part1(input: string): number {
  const instructions = input
    .split(' ')
    .map((instruction) => parseInstruction2(instruction))
  const possibleValues = getPossibleNumbers(0, instructions, 3)
  return [...possibleValues].reduce((acc, curr) => acc + curr)
}

export function part2(input: string): number {
  return 0
}

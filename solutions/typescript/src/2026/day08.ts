export function part1(input: string): string {
  const seed = input.split('\n')[0].split(': ')[1]
  const startIndex = Number(input.split('\n')[1].split(': ')[1]) - 1
  const passwordLength = Number(input.split('\n')[2].split(': ')[1])

  return findPassword(seed, startIndex, passwordLength)
}

export function part2(input: string): string {
  const passwordStartOffset = 100000000000000

  const seed = input.split('\n')[0].split(': ')[1]
  const startIndex =
    Number(input.split('\n')[1].split(': ')[1]) - 1 + passwordStartOffset
  const passwordLength = Number(input.split('\n')[2].split(': ')[1])

  return findPassword(seed, startIndex, passwordLength)
}

function findPassword(
  seed: string,
  startIndex: number,
  passwordLength: number
): string {
  const knownIndexes = new Map<number, string>()
  for (let i = 0; i < seed.length; i++) {
    knownIndexes.set(i, seed[i])
  }

  const indexesToFind = []
  for (let i = 0; i < passwordLength; i++) {
    indexesToFind.push(startIndex + i)
  }

  return indexesToFind
    .map((index) => findCharacterAtIndex(index, seed, knownIndexes))
    .join('')
}

function findCharacterAtIndex(
  index: number,
  seed: string,
  knownIndexes: Map<number, string>
): string {
  if (knownIndexes.has(index)) {
    return knownIndexes.get(index)!
  }

  const largestTriangularNumberIndexBelow =
    getLargestTriangularIndexBelowNumber(index - seed.length)
  const largestTriangularNumberBelow =
    (largestTriangularNumberIndexBelow *
      (largestTriangularNumberIndexBelow + 1)) /
    2

  const difference = index - seed.length - largestTriangularNumberBelow

  const indexWithSameValue = 2 * largestTriangularNumberIndexBelow - difference

  const character = findCharacterAtIndex(indexWithSameValue, seed, knownIndexes)
  knownIndexes.set(index, character)
  return character
}

function getLargestTriangularIndexBelowNumber(input: number): number {
  let n = 0
  do {
    n++
  } while ((n * (n + 1)) / 2 <= input)
  return n - 1
}

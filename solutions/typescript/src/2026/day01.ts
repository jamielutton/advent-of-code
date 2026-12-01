export function part1(input: string): number {
  const lines = input.split('\n')

  const idCounts = new Map<number, number>()

  for (const line of lines) {
    const id = Number(line)
    idCounts.set(id, (idCounts.get(id) ?? 0) + 1)
  }

  const sortedIdCounts = idCounts
    .entries()
    .toArray()
    .sort(([_id1, count1], [_id2, count2]) => count1 - count2)
    .reverse()

  return sortedIdCounts.slice(0, 3).reduce((acc, [id, _]) => acc * id, 1)
}

export function part2(input: string): number {
  const lines = input.split('\n')

  const idCounts = new Map<number, number>()

  for (const line of lines) {
    const id = Number(line)
    idCounts.set(id, (idCounts.get(id) ?? 0) + 1)
  }

  const sortedIdCounts = idCounts
    .entries()
    .toArray()
    .sort(([_id1, count1], [_id2, count2]) => count1 - count2)

  return sortedIdCounts.slice(0, 3).reduce((acc, [id, _]) => acc * id, 1)
}

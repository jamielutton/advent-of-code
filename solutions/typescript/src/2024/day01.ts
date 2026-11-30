export function part1(input: string): number {
  const lines = input.split('\n')

  const group1Ids: number[] = []
  const group2Ids: number[] = []

  for (const line of lines) {
    const [group1Id, group2Id] = line.split('   ').map(Number)
    group1Ids.push(group1Id)
    group2Ids.push(group2Id)
  }

  group1Ids.sort((a, b) => a - b)
  group2Ids.sort((a, b) => a - b)

  let listDifference = 0
  for (let i = 0; i < group1Ids.length; i++) {
    listDifference += Math.abs(group1Ids[i] - group2Ids[i])
  }

  return listDifference
}

export function part2(input: string): number {
  const lines = input.split('\n')

  const group1Ids: number[] = []
  const group2Ids: number[] = []

  const group2IdCounts: Map<number, number> = new Map()

  for (const line of lines) {
    const [group1Id, group2Id] = line.split('   ').map(Number)
    group1Ids.push(group1Id)
    group2Ids.push(group2Id)
  }

  for (const id of group2Ids) {
    group2IdCounts.set(id, (group2IdCounts.get(id) ?? 0) + 1)
  }

  let similarityScore = 0
  for (const id of group1Ids) {
    similarityScore += id * (group2IdCounts.get(id) ?? 0)
  }
  return similarityScore
}

export function part1(input: string): number {
  return calculateDistance(input)
}

export function part2(input: string): number {
  return calculateDistance(optimiseInstructions(input))
}

function calculateDistance(instructions: string): number {
  const waypoints = 'roygbv'

  let distanceTravelled = 0

  let current = 'r'

  for (const target of instructions) {
    const upcomingWaypoints =
      waypoints.slice(waypoints.indexOf(current) + 1) +
      waypoints.slice(0, waypoints.indexOf(current) + 1)
    distanceTravelled += upcomingWaypoints.indexOf(target) + 1
    current = target
  }

  return distanceTravelled
}

function optimiseInstructions(instructions: string): string {
  const waypoints = 'roygbv'

  return instructions
    .split('')
    .sort((a, b) => {
      // Robot always starts on r, so completing all 'r' instructions first gives largest distance initially
      if (a === 'r') {
        return -1
      } else if (b === 'r') {
        return 1
      }
      // After instructions of one waypoint colour are complete, largest distance is achieved by completing all
      // instructions for the letter that is furthest from the last completed one, i.e. v is furthest from r, b is
      // furthest from v, etc.
      return waypoints.indexOf(b) - waypoints.indexOf(a)
    })
    .join('')
}

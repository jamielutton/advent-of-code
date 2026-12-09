export function part1(input: string): [number, number] {
  return findCoordinates('SHOVEL', input.split('\n'))
}

export function part2(input: string): [number, number] {
  return findCoordinates3('X', input.split('\n'), [])
}

const foundCoordinates = new Map<string, [number, number]>()

// type Location = {
//     id: string,
//     known: true,
//     coordinates: [number, number]
// } | {
//     id: string,
//     known: false,
//     requires: string[]
// } |

function findCoordinates(
  target: string,
  locations: string[]
): [number, number] {
  if (foundCoordinates.has(target)) {
    return foundCoordinates.get(target)!
  }

  const location = locations.find((loc) => loc.startsWith(`${target} is`))

  if (!location) {
    throw new Error(`Could not find location of ${target}`)
  }

  if (location.startsWith(`${target} is at`)) {
    const regex = /(\w+) is at (\d+),(\d+)/g
    const [_, __, xCoordinate, yCoordinate] = regex.exec(location)!
    const coordinates: [number, number] = [
      Number(xCoordinate),
      Number(yCoordinate),
    ]
    foundCoordinates.set(target, coordinates)
    return coordinates
  } else if (location.startsWith(`${target} is between`)) {
    const regex = /(\w+) is between (\w+) and (\w+)/g
    const [_, __, first, second] = regex.exec(location)!
    const coordinatesOfFirst = findCoordinates(first, locations)
    const coordinatesOfSecond = findCoordinates(second, locations)
    const coordinates: [number, number] = [
      (coordinatesOfFirst[0] + coordinatesOfSecond[0]) / 2,
      (coordinatesOfFirst[1] + coordinatesOfSecond[1]) / 2,
    ]
    foundCoordinates.set(target, coordinates)
    return coordinates
  } else {
    const regex = /(\w+) is ([+-]\d+),([+-]\d+) from (\w+)/g
    const [_, __, xDisplacement, yDisplacement, source] = regex.exec(location)!
    const coordinatesOfSource = findCoordinates(source, locations)
    const coordinatesOfTarget: [number, number] = [
      coordinatesOfSource[0] + Number(xDisplacement),
      coordinatesOfSource[1] + Number(yDisplacement),
    ]
    foundCoordinates.set(target, coordinatesOfTarget)
    return coordinatesOfTarget
  }
}

function specifiesExactLocation(target: string, location: string): boolean {
  return new RegExp(`^${target} is at (\\d+),(\\d+)`, 'g').test(location)
}

function specifiesAsMidpoint(target: string, location: string): boolean {
  return (
    new RegExp(`^${target} is between (\\w+) and (\\w+)`, 'g').test(location) ||
    new RegExp(`(\\w+) is between ${target} and (\\w+)`, 'g').test(location) ||
    new RegExp(`(\\w+) is between (\\w+) and ${target}$`, 'g').test(location)
  )
}

function specifiesRelativeToAnother(target: string, location: string): boolean {
  return (
    new RegExp(`^${target} is ([+-]\\d+),([+-]\\d+) from (\\w+)`, 'g').test(
      location
    ) ||
    new RegExp(`(\\w+) is ([+-]\\d+),([+-]\\d+) from ${target}$`, 'g').test(
      location
    )
  )
}

function getCoordinatesFromExactLocation(
  target: string,
  location: string
): [number, number] {
  const regex = new RegExp(`^${target} is at (\\d+),(\\d+)`, 'g')
  // if (target === 'RVDVH') {
  //     console.log(`Regex is ${regex.source}`)
  //     console.log(`Location is ${location}`)
  // }
  const [_, __, xCoordinate, yCoordinate] = regex.exec(location)!
  // console.log(`${target} was found at ${xCoordinate},${yCoordinate}`)
  return [Number(xCoordinate), Number(yCoordinate)]
}

function getCoordinatesFromMidpointDescription(
  target: string,
  location: string,
  locationsAlreadyChecked: string[],
  allLocations: string[]
): [number, number] | undefined {
  const regex = new RegExp(`(\\w+) is between (\\w+) and (\\w+)`, 'g')
  const [_, midpoint, firstVertex, secondVertex] = regex.exec(location)!

  if (target === midpoint) {
    // console.log(`${target} is the midpoint of ${firstVertex} and ${secondVertex}`)

    if (
      locationsAlreadyChecked.includes(firstVertex) ||
      locationsAlreadyChecked.includes(secondVertex)
    ) {
      return undefined
    }

    const coordinatesOfFirst = findCoordinates3(firstVertex, allLocations, [
      ...locationsAlreadyChecked,
      target,
    ])
    const coordinatesOfSecond = findCoordinates3(secondVertex, allLocations, [
      ...locationsAlreadyChecked,
      target,
    ])
    if (!coordinatesOfFirst || !coordinatesOfSecond) {
      return undefined
    }

    return [
      (coordinatesOfFirst[0] + coordinatesOfSecond[0]) / 2,
      (coordinatesOfFirst[1] + coordinatesOfSecond[1]) / 2,
    ]
  } else {
    const knownVertex = target === firstVertex ? secondVertex : firstVertex

    // console.log(`${target} and ${knownVertex} have midpoint of ${midpoint}`)

    if (locationsAlreadyChecked.includes(midpoint)) {
      // console.log(`Cannot proceed as ${target} is needed to find ${midpoint}, but ${midpoint} is needed to find ${target}`)
      return undefined
    }
    const coordinatesOfMidpoint = findCoordinates3(midpoint, allLocations, [
      ...locationsAlreadyChecked,
      target,
    ])
    if (!coordinatesOfMidpoint) {
      return undefined
    }

    if (locationsAlreadyChecked.includes(knownVertex)) {
      // console.log(`Cannot proceed as ${target} is needed to find ${knownVertex}, but ${knownVertex} is needed to find ${target}`)
      return undefined
    }
    const coordinatesOfKnownVertex = findCoordinates3(
      knownVertex,
      allLocations,
      [...locationsAlreadyChecked, target]
    )
    if (!coordinatesOfKnownVertex) {
      return undefined
    }

    return [
      2 * coordinatesOfMidpoint[0] - coordinatesOfKnownVertex[0],
      2 * coordinatesOfMidpoint[1] - coordinatesOfKnownVertex[1],
    ]
  }
}

function getCoordinatesFromRelativeDescription(
  target: string,
  location: string,
  locationsAlreadyChecked: string[],
  allLocations: string[]
): [number, number] | undefined {
  const regex = new RegExp(`(\\w+) is ([+-]\\d+),([+-]\\d+) from (\\w+)`, 'g')
  const [_, first, xDisplacement, yDisplacement, second] = regex.exec(location)!

  if (target === first) {
    // console.log(`${target} = ${second} + (${xDisplacement},${yDisplacement})`)

    if (locationsAlreadyChecked.includes(second)) {
      // console.log(`Cannot proceed as ${target} is needed to find ${second}, but ${second} is needed to find ${target}`)
      return undefined
    }

    const startingPointCoordinates = findCoordinates3(second, allLocations, [
      ...locationsAlreadyChecked,
      target,
    ])
    if (!startingPointCoordinates) {
      return undefined
    }
    return [
      startingPointCoordinates[0] + Number(xDisplacement),
      startingPointCoordinates[1] + Number(yDisplacement),
    ]
  } else {
    // console.log(`${target} = ${first} - (${xDisplacement},${yDisplacement})`)

    if (locationsAlreadyChecked.includes(second)) {
      // console.log(`Cannot proceed as ${target} is needed to find ${first}, but ${first} is needed to find ${target}`)
      return undefined
    }

    const startingPointCoordinates = findCoordinates3(first, allLocations, [
      ...locationsAlreadyChecked,
      target,
    ])
    if (!startingPointCoordinates) {
      return undefined
    }

    return [
      startingPointCoordinates[0] - Number(xDisplacement),
      startingPointCoordinates[1] - Number(yDisplacement),
    ]
  }
}

function findCoordinates3(
  target: string,
  locations: string[],
  locationsAlreadyChecked: string[]
): [number, number] | undefined {
  // console.log(`Trying to find coordinates of ${target}`)
  if (foundCoordinates.has(target)) {
    // console.log(`${target} was already found`)
    return foundCoordinates.get(target)!
  }

  // Get this into lower loop later
  const relevantLocations = locations.filter((location) => {
    return (
      specifiesExactLocation(target, location) ||
      specifiesAsMidpoint(target, location) ||
      specifiesRelativeToAnother(target, location)
    )
  })

  // console.log(`Relevant locations for ${target} are: \n${relevantLocations.join('\n')}`)

  for (const location of relevantLocations) {
    // console.log(`Trying to use location "${location}" to find ${target}`)
    if (specifiesExactLocation(target, location)) {
      // console.log('Exact location specified')
      const coordinates = getCoordinatesFromExactLocation(target, location)
      foundCoordinates.set(target, coordinates)
      return coordinates
    } else if (specifiesAsMidpoint(target, location)) {
      // console.log('Midpoint specified')
      const coordinates = getCoordinatesFromMidpointDescription(
        target,
        location,
        locationsAlreadyChecked,
        locations
      )
      if (!coordinates) {
        continue
      }
      foundCoordinates.set(target, coordinates)
      return coordinates
    } else if (specifiesRelativeToAnother(target, location)) {
      // console.log('Relative position specified')
      const coordinates = getCoordinatesFromRelativeDescription(
        target,
        location,
        locationsAlreadyChecked,
        locations
      )
      if (!coordinates) {
        continue
      }
      foundCoordinates.set(target, coordinates)
      return coordinates
    }
  }

  return undefined
}

// function findCoordinates2(
//   target: string,
//   locations: string[],
//   locationsAlreadyChecked: string[]
// ): [number, number] {
//   console.log(`Trying to find coordinates of ${target}`)
//   if (foundCoordinates.has(target)) {
//     console.log(`${target} was already found`)
//     return foundCoordinates.get(target)!
//   }
//   // console.log(`Coordinates found thus far: {foundCoordinates.keys().toArray()}`)
//
//   const location = locations.find((loc) => loc.startsWith(`${target} is`))
//
//   if (location) {
//     if (location.startsWith(`${target} is at`)) {
//       const regex = /(\w+) is at (\d+),(\d+)/g
//       const [_, __, xCoordinate, yCoordinate] = regex.exec(location)!
//       const coordinates: [number, number] = [
//         Number(xCoordinate),
//         Number(yCoordinate),
//       ]
//       foundCoordinates.set(target, coordinates)
//       return coordinates
//     } else if (location.startsWith(`${target} is between`)) {
//       const regex = /(\w+) is between (\w+) and (\w+)/g
//       const [_, __, first, second] = regex.exec(location)!
//
//       if (
//         !locationsAlreadyChecked.includes(first) &&
//         !locationsAlreadyChecked.includes(second)
//       ) {
//         const coordinatesOfFirst = findCoordinates2(first, locations, [
//           ...locationsAlreadyChecked,
//           target,
//         ])
//         const coordinatesOfSecond = findCoordinates2(second, locations, [
//           ...locationsAlreadyChecked,
//           target,
//         ])
//         const coordinates: [number, number] = [
//           (coordinatesOfFirst[0] + coordinatesOfSecond[0]) / 2,
//           (coordinatesOfFirst[1] + coordinatesOfSecond[1]) / 2,
//         ]
//         foundCoordinates.set(target, coordinates)
//         return coordinates
//       }
//     } else {
//       const regex = /(\w+) is ([+-]\d+),([+-]\d+) from (\w+)/g
//       const [_, __, xDisplacement, yDisplacement, source] =
//         regex.exec(location)!
//
//       if (!locationsAlreadyChecked.includes(source)) {
//         const coordinatesOfSource = findCoordinates2(source, locations, [
//           ...locationsAlreadyChecked,
//           target,
//         ])
//         const coordinatesOfTarget: [number, number] = [
//           coordinatesOfSource[0] + Number(xDisplacement),
//           coordinatesOfSource[1] + Number(yDisplacement),
//         ]
//         foundCoordinates.set(target, coordinatesOfTarget)
//         return coordinatesOfTarget
//       }
//     }
//   }
//
//   console.log(`No direct locations found for ${target}`)
//   const indirectLocations = locations.filter((location) => {
//     return (
//       new RegExp(`(\\w+) is between ${target} and (\\w+)`, 'g').test(
//         location
//       ) ||
//       new RegExp(`(\\w+) is between (\\w+) and ${target}$`, 'g').test(
//         location
//       ) ||
//       new RegExp(`(\\w+) is ([+-]\\d+),([+-]\\d+) from ${target}$`, 'g').test(
//         location
//       )
//     )
//   })
//
//   console.log(`Indirect locations found for ${target}: ${indirectLocations}`)
//   //
//   // console.log(locations.filter(location => location.includes(target)))
//
//   // if (target === 'MJ') {
//   //     console.log('TESTING REGEX')
//   //     console.log(`Regex under test: ` + new RegExp(`(\\w+) is between ${target} and (\\w+)`).source)
//   //     console.log(new RegExp(`(\w+) is between ${target} and (\w+)`, 'g').test('WG is between MJ and SGKTGN'))
//   // }
//
//   // console.log(`Target: ${target}`)
//   // const match = new RegExp(`(\w+) is between ${target} and (\w+)`, 'g').test('WG is between MJ and SGKTGN" to for MJ')
//   // console.log(`Matching string "${location}" for ${target}: ${match}`)
//
//   if (indirectLocations.length === 0) {
//     throw new Error(`Could not find location of ${target}`)
//   }
//
//   for (const location of indirectLocations) {
//     // console.log(location)
//
//     if (/(\w+) is between (\w+) and (\w+)/g.test(location)) {
//       const regex = /(\w+) is between (\w+) and (\w+)/g
//       const [_, midpoint, first, second] = regex.exec(location)!
//
//       const otherVertex = first === target ? second : first
//
//       console.log(`Using location: ${location}`)
//       if (
//         locationsAlreadyChecked.includes(midpoint) ||
//         locationsAlreadyChecked.includes(otherVertex)
//       ) {
//         continue
//       }
//
//       const coordinatesOfOtherVertex = findCoordinates2(
//         otherVertex,
//         locations,
//         [...locationsAlreadyChecked, target]
//       )
//       const coordinatesOfMidpoint = findCoordinates2(midpoint, locations, [
//         ...locationsAlreadyChecked,
//         target,
//       ])
//       const coordinates: [number, number] = [
//         2 * coordinatesOfMidpoint[0] - coordinatesOfOtherVertex[0],
//         2 * coordinatesOfMidpoint[1] - coordinatesOfOtherVertex[1],
//       ]
//       foundCoordinates.set(target, coordinates)
//       return coordinates
//     } else if (/(\w+) is ([+-]\d+),([+-]\d+) from (\w+)/g.test(location)) {
//       console.log(`Using location: ${location}`)
//
//       const regex = /(\w+) is ([+-]\d+),([+-]\d+) from (\w+)/g
//       const [_, source, xDisplacement, yDisplacement, __] =
//         regex.exec(location)!
//       console.log(`Source is ${source}`)
//
//       if (locationsAlreadyChecked.includes(source)) {
//         continue
//       }
//
//       const coordinatesOfSource = findCoordinates2(source, locations, [
//         ...locationsAlreadyChecked,
//         target,
//       ])
//       if (!coordinatesOfSource) {
//         console.log(`Failed to find coordinates of ${source}`)
//       }
//       const coordinatesOfTarget: [number, number] = [
//         coordinatesOfSource[0] - Number(xDisplacement),
//         coordinatesOfSource[1] - Number(yDisplacement),
//       ]
//       foundCoordinates.set(target, coordinatesOfTarget)
//       return coordinatesOfTarget
//     }
//   }
// }

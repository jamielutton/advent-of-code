type Grid = ('.' | '#')[][]

export function part1(input: string): number {
  const grid: Grid = input.split('\n').map((line) => line.split('')) as Grid

  let squaresFound = 0

  for (let row = 0; row < grid.length - 1; row++) {
    for (let col = 0; col < grid[row].length - 1; col++) {
      if (grid[row][col] !== '#') {
        continue
      }

      const possibleSquares = getPossibleUprightSquares([row, col], grid)
      squaresFound += possibleSquares.filter((square) =>
        cornersAreTrees(square, grid)
      ).length
    }
  }

  return squaresFound
}

export function part2(input: string): number {
  const grid: Grid = input.split('\n').map((line) => line.split('')) as Grid

  let squaresFound = 0

  for (let row = 0; row < grid.length - 1; row++) {
    for (let col = 0; col < grid[row].length - 1; col++) {
      if (grid[row][col] !== '#') {
        continue
      }

      const possibleSquares = [
        ...getPossibleUprightSquares([row, col], grid),
        ...getPossibleSlantedSquares([row, col], grid),
      ]

      squaresFound += possibleSquares.filter((square) =>
        cornersAreTrees(square, grid)
      ).length
    }
  }

  return squaresFound
}

function cornersAreTrees(coordinates: [number, number][], grid: Grid): boolean {
  return coordinates.every(([row, col]) => grid[row][col] === '#')
}

// Returns all squares that contain the starting coordinates as the top left corner for an upright square
function getPossibleUprightSquares(
  coordinates: [number, number],
  grid: Grid
): [number, number][][] {
  const squares = []
  const [x, y] = coordinates
  for (
    let sideLength = 1;
    x + sideLength < grid[x].length && y + sideLength < grid.length;
    sideLength++
  ) {
    const corners: [number, number][] = [
      [x, y],
      [x, y + sideLength],
      [x + sideLength, y],
      [x + sideLength, y + sideLength],
    ]
    squares.push(corners)
  }

  return squares
}

// Returns all squares that contain the starting coordinates as the highest corner vertically for a slanted square
function getPossibleSlantedSquares(
  first: [number, number],
  grid: Grid
): [number, number][][] {
  function rotateVector90DegreesClockwise(
    vector: [number, number]
  ): [number, number] {
    return [-vector[1], vector[0]]
  }

  function cornersAreContainedWithinGrid(
    square: [number, number][],
    grid: Grid
  ) {
    return !square.some(
      (corner) =>
        corner[0] < 0 ||
        corner[0] > grid[x].length ||
        corner[1] < 0 ||
        corner[1] > grid.length
    )
  }

  const squares = []

  const [x, y] = first

  // Create a vector representing the displacement from the current coordinate to the coordinate that would be next
  // when walking 'clockwise' around the square
  for (
    let initialXDisplacement = 1;
    x + initialXDisplacement < grid[x].length;
    initialXDisplacement++
  ) {
    for (
      let initialYDisplacement = 1;
      y + initialYDisplacement < grid.length;
      initialYDisplacement++
    ) {
      const firstToSecondDisplacement: [number, number] = [
        initialXDisplacement,
        initialYDisplacement,
      ]
      const second: [number, number] = [
        first[0] + firstToSecondDisplacement[0],
        first[1] + firstToSecondDisplacement[1],
      ]

      const secondToThirdDisplacement = rotateVector90DegreesClockwise(
        firstToSecondDisplacement
      )
      const third: [number, number] = [
        second[0] + secondToThirdDisplacement[0],
        second[1] + secondToThirdDisplacement[1],
      ]

      const thirdToFourthDisplacement = rotateVector90DegreesClockwise(
        secondToThirdDisplacement
      )
      const fourth: [number, number] = [
        third[0] + thirdToFourthDisplacement[0],
        third[1] + thirdToFourthDisplacement[1],
      ]

      const square = [first, second, third, fourth]
      if (cornersAreContainedWithinGrid(square, grid)) {
        squares.push(square)
      }
    }
  }

  return squares
}

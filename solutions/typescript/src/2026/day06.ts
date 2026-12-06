export function part1(input: string): number {
    const connections = input.split('\n')

    const connectionMap = getConnectionMap(connections)
    return getMiddleId(connectionMap)
}

type Constraint = {
    id: number,
    requiredCoordinates: [number, number],
}
const CONSTRAINTS: Constraint[] = [
    {
        id: 1,
        requiredCoordinates: [47, 30]
    },
    {
        id: 2,
        requiredCoordinates: [29, 59]
    },
    {
        id: 3,
        requiredCoordinates: [56, 35]
    },
]

export function part2(input: string): string {
    const connections = input.split('\n')
    const connectionMap = getConnectionMap(connections)

    const grid = buildGrid(connectionMap)
    const possibleOrientations = getPossibleOrientations(grid)

    for (const orientation of possibleOrientations) {
        const validateGridResult = validateGrid(orientation, CONSTRAINTS)
        if (validateGridResult.satisfiesConstraints) {
            const translation = validateGridResult.translation
            const coordinatesOfTarget = findCoordinatesInGrid(orientation, 2026)
            return [coordinatesOfTarget[0] + translation[0], coordinatesOfTarget[1] + translation[1]].join(',')
        }
    }

    throw new Error('No valid grid found')
}

function getConnectionMap(connections: string[]) {
    const connectionMap = new Map<number, number[]>()

    for (const connection of connections) {
        const source = Number(connection.split('-')[0])
        const targets = connection.split('-')[1].split(',').map(Number)

        if (!connectionMap.has(source)) {
            connectionMap.set(source, [])
        }
        for (const target of targets) {
            connectionMap.get(source)?.push(target)
        }

        for (const target of targets) {
            if (!connectionMap.has(target)) {
                connectionMap.set(target, [])
            }
            connectionMap.get(target)?.push(source)
        }
    }
    return connectionMap
}


// ===== Part 1 =====

function getMiddleId(connectionMap: Map<number, number[]>) {
    const connectionMapCopy = structuredClone(connectionMap)

    while (connectionMapCopy.size > 1) {
        removeOuterSquare(connectionMapCopy)
    }

    return connectionMapCopy.keys().toArray()[0]
}

// For a map of IDs and their connections, remove the outermost square (or border)
function removeOuterSquare(connectionMap: Map<number, number[]>) {
    const outerSquareIds = connectionMap
        .entries()
        .filter(([_, connections]) => {
            return connections.length < 4
        })
        .map(([id, _]) => id)
        .toArray()

    for (const id of outerSquareIds) {
        connectionMap.delete(id)
    }

    for (const [id, connections] of connectionMap) {
        connectionMap.set(
            id,
            connections.filter((id) => !outerSquareIds.includes(id))
        )
    }
}

// ===== Part 2 =====

function findCoordinatesInGrid(grid: number[][], target: number): [number, number] {
    for (let row = 0; row < grid.length; row++) {
        for (let col = 0; col < grid.length; col++) {
            if (grid[row][col] === target) {
                return [row, col]
            }
        }
    }
    throw new Error(`Element ${target} not found`)
}

function validateGrid(grid: number[][], constraints: Constraint[]): {
    satisfiesConstraints: false
} | {
    satisfiesConstraints: true,
    translation: [number, number]
} {
    const translation = determineTranslation(grid, constraints[0])
    for (let i = 1; i < constraints.length; i++) {
        const coordinates = findCoordinatesInGrid(grid, constraints[i].id)
        if (coordinates[0] + translation[0] !== constraints[i].requiredCoordinates[0] || coordinates[1] + translation[1] !== constraints[i].requiredCoordinates[1]) {
            return {satisfiesConstraints: false}
        }
    }

    return { satisfiesConstraints: true, translation }
}

// Returns the translation that would be need to be applied to a grid for it to satisfy a constraint
function determineTranslation(grid: number[][], constraint: Constraint): [number, number] {
    const coordinates = findCoordinatesInGrid(grid, constraint.id)
    return [constraint.requiredCoordinates[0] - coordinates[0], constraint.requiredCoordinates[1] - coordinates[1]]
}

// Construct a valid grid that satisfies the connections specified in connectionMap
function buildGrid(connectionMap: Map<number, number[]>): number[][] {
    const gridWidth = Math.sqrt(connectionMap.size)

    const grid: number[][] = new Array(gridWidth)
        .fill(0)
        .map(() =>
            new Array(gridWidth).fill(0)
        )

    const leftToPlace = structuredClone(connectionMap)
    for (let i = 0; i <= (gridWidth + 1) / 2; i++) {
        const outerSquare = getOuterSquare(leftToPlace)

        if (outerSquare.size === 1) {
            grid[i][i] = outerSquare.entries().toArray()[0][0]
            return grid
        }

        const topLeftCorner = outerSquare.entries().filter(([id, connections]) => {
            if (i === 0) {
                // Constructing outermost square of grid, so any corner can be arbitrarily chosen as top left
                return connections.length === 2
            } else {
                // A square has already been placed in the grid. The top left corner of the next innermost square must have only
                // two connections to the IDs left to place, and those must be neighbours of the most recently placed top left corner
                // return connections.length === 2 && connections.every(connection => previousTopLeftCornerPlaced.connections.includes(connection))

                const previousTopLeftCornerId = grid[i - 1][i - 1]
                const previousTopLeftCornerConnections = connectionMap.get(previousTopLeftCornerId)!

                const allConnections = connectionMap.get(id)!
                return allConnections.filter(connection => previousTopLeftCornerConnections.includes(connection)).length === 2
            }
        }).toArray()[0]

        const chain = [topLeftCorner[0]]
        for (let j = 1; j < outerSquare.size; j++) {
            const prev = chain[chain.length - 1]
            const next = outerSquare.get(prev)!.find(connection => {
                return !chain.includes(connection) && outerSquare.get(connection)?.includes(prev)
            })!
            chain.push(next)
        }
        const chainNeedsReversed = !connectionMap.get(chain[1])?.includes(grid[i - 1]?.[i + 1])
        const directedChain = [chain[0], ...(chainNeedsReversed ? chain.reverse().slice(0, -1) : chain.slice(1))]

        const numberOfPlacements = directedChain.length
        for (let j = 0; j < numberOfPlacements / 4; j++) {
            grid[i][i + j] = directedChain.shift()!
        }
        for (let j = 0; j < numberOfPlacements / 4; j++) {
            grid[i + j][gridWidth - 1 - i] = directedChain.shift()!
        }
        for (let j = 0; j < numberOfPlacements / 4; j++) {
            grid[gridWidth - i - 1][gridWidth - i - j - 1] = directedChain.shift()!
        }
        for (let j = 0; j < numberOfPlacements / 4; j++) {
            grid[gridWidth - i - j - 1][i] = directedChain.shift()!
        }

        removeOuterSquare(leftToPlace)
    }

    return grid
}

// Returns all possible orientations of a particular grid that can be obtained through horizontal or vertical reflections or rotations
// May be some redundancy here, but constructs only 16 orientations, so duplication will be low
function getPossibleOrientations(startingGrid: number[][]): number[][][] {
    const orientations: number[][][] = []
    let grid = structuredClone(startingGrid)
    for (let i = 0; i < 4; i++) {
        orientations.push(grid)
        orientations.push(flipHorizontally(grid))
        orientations.push(flipVertically(grid))
        orientations.push(flipHorizontally(flipVertically(grid)))
        grid = rotate90DegreesClockwise(grid)
    }

    return orientations

    function rotate90DegreesClockwise(grid: number[][]): number[][] {
        return grid[0].map((_, i) => grid.map(row => row[i]).toReversed())
    }

    function flipHorizontally(grid: number[][]): number[][] {
        return grid.map(row => row.toReversed())
    }

    function flipVertically(grid: number[][]): number[][] {
        return grid.toReversed()
    }
}

function getOuterSquare(connectionMap: Map<number, number[]>): Map<number, number[]> {
    const outerSquare = new Map<number, number[]>
    connectionMap
        .entries()
        .filter(([_, connections]) => {
            return connections.length < 4
        })
        .forEach(([id, connections]) => outerSquare.set(id, connections))
    return outerSquare
}
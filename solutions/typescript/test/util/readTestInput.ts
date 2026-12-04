import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

export async function readInput(
  year: number,
  day: number,
  part?: number
): Promise<string> {
  const filename = join(
    __dirname,
    `../${year}/inputs/day${String(day).padStart(2, '0')}${part ? `-${part}` : ''}.sample.txt`
  )

  return readFile(filename, 'utf-8')
}

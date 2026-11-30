import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

export async function readInput(year: number, day: number): Promise<string> {
  const filename = join(
    __dirname,
    `../../../../inputs/${year}/day${String(day).padStart(2, '0')}.txt`
  )

  return readFile(filename, 'utf-8')
}

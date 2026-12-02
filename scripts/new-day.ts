// Scaffolds one Advent of Code day: src/<year>/day<N>.ts, its spec, and assets/<year>/day<N>.txt.
//
//   npm run new              today's puzzle (AoC days start at midnight UTC-5)
//   npm run new -- 7         day 7 of the current year
//   npm run new -- 7 2025    day 7 of 2025
//
// Existing files are never overwritten. When AOC_SESSION is set (in the environment or in .env),
// the puzzle input is downloaded into the asset file if that file is missing or empty.
// The first day of a new year also gets a `test:<year>` npm script.
import fs from 'node:fs'
import path from 'node:path'

const AOC_UTC_OFFSET_HOURS = -5
const root = path.resolve(import.meta.dirname, '..')

try {
  process.loadEnvFile(path.join(root, '.env'))
} catch {
  // no .env file: rely on the environment
}

function fail(message: string): never {
  console.error(message)
  process.exit(1)
}

function aocToday() {
  const now = new Date(Date.now() + AOC_UTC_OFFSET_HOURS * 3_600_000)
  return {
    year: now.getUTCFullYear(),
    month: now.getUTCMonth() + 1,
    day: now.getUTCDate(),
  }
}

function parseArgs() {
  const [dayArg, yearArg] = process.argv.slice(2)
  const today = aocToday()
  const year = yearArg ? Number(yearArg) : today.year
  let day: number
  if (dayArg) {
    day = Number(dayArg)
  } else if (today.month === 12 && today.day <= 25) {
    day = today.day
  } else {
    fail('No puzzle today. Pass the day: npm run new -- <day> [year]')
  }
  if (!Number.isInteger(day) || day < 1 || day > 25)
    fail(`Invalid day: ${dayArg}`)
  if (!Number.isInteger(year) || year < 2015) fail(`Invalid year: ${yearArg}`)
  return { day, year }
}

function solutionTemplate() {
  return `export function parse(content: string) {
  return content.split('\\n')
}

export function solution1(content: string): number {
  const lines = parse(content)
  throw new Error('not implemented')
}

export function solution2(content: string): number {
  const lines = parse(content)
  throw new Error('not implemented')
}
`
}

function specTemplate(year: number, day: number) {
  return `import { describe, it } from 'node:test'
import { equal } from 'node:assert'
import { readInput } from '../shared.js'
import { solution1, solution2 } from './day${day}.js'

// Tests start as todo: they run and print the actual value, but don't fail the suite.
// Put in the expected value and drop \`.todo\` once the answer is accepted.
describe('${year}/day${day}', () => {
  const demo = \`\`

  it.todo('demo 1', () => {
    equal(solution1(demo), 0)
  })

  it.todo('part 1', () => {
    equal(solution1(readInput(${year}, ${day})), 0)
  })

  it.todo('demo 2', () => {
    equal(solution2(demo), 0)
  })

  it.todo('part 2', () => {
    equal(solution2(readInput(${year}, ${day})), 0)
  })
})
`
}

function createIfMissing(relPath: string, content: string) {
  const file = path.join(root, relPath)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  try {
    fs.writeFileSync(file, content, { flag: 'wx' })
    console.log(`  created  ${relPath}`)
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== 'EEXIST') throw e
    console.log(`  exists   ${relPath}`)
  }
}

function addYearTestScript(year: number) {
  const file = path.join(root, 'package.json')
  const pkg = JSON.parse(fs.readFileSync(file, 'utf8'))
  const name = `test:${year}`
  if (pkg.scripts[name]) return
  const command = `node --import tsx --test-reporter spec --test src/${year}/*.spec.ts`
  // keep newest year first, right after "test"
  const scripts: Record<string, string> = {}
  for (const [key, value] of Object.entries<string>(pkg.scripts)) {
    scripts[key] = value
    if (key === 'test') scripts[name] = command
  }
  scripts[name] ??= command
  pkg.scripts = scripts
  fs.writeFileSync(file, JSON.stringify(pkg, null, 2) + '\n')
  console.log(`  added    npm script ${name}`)
}

async function downloadInput(year: number, day: number, relPath: string) {
  const file = path.join(root, relPath)
  if (fs.existsSync(file) && fs.statSync(file).size > 0) {
    console.log(`  exists   ${relPath}`)
    return
  }

  const session = process.env.AOC_SESSION
  const unlocksAt = Date.UTC(year, 11, day, -AOC_UTC_OFFSET_HOURS)
  let reason = ''
  if (!session) {
    reason = 'set AOC_SESSION in .env to download it'
  } else if (Date.now() < unlocksAt) {
    reason = `unlocks ${new Date(unlocksAt).toLocaleString()}`
  } else {
    const res = await fetch(
      `https://adventofcode.com/${year}/day/${day}/input`,
      {
        headers: {
          Cookie: `session=${session}`,
          'User-Agent':
            process.env.AOC_USER_AGENT || 'node-adventofcode new-day script',
        },
      }
    )
    const body = await res.text()
    if (res.ok) {
      // stored without trailing newline, like the inputs pasted in earlier years
      const input = body.replace(/\n+$/, '')
      fs.writeFileSync(file, input)
      console.log(`  fetched  ${relPath} (${input.split('\n').length} lines)`)
      return
    }
    reason = `download failed: ${res.status} ${body.trim().split('\n')[0]}`
  }

  if (!fs.existsSync(file)) fs.writeFileSync(file, '')
  console.log(`  empty    ${relPath} (${reason})`)
}

const { day, year } = parseArgs()
console.log(`${year} day ${day}`)
createIfMissing(`src/${year}/day${day}.ts`, solutionTemplate())
createIfMissing(`src/${year}/day${day}.spec.ts`, specTemplate(year, day))
fs.mkdirSync(path.join(root, `assets/${year}`), { recursive: true })
await downloadInput(year, day, `assets/${year}/day${day}.txt`)
addYearTestScript(year)
console.log(`
puzzle  https://adventofcode.com/${year}/day/${day}
test    node --import tsx --test-reporter spec --test src/${year}/day${day}.spec.ts`)

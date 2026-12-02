import { describe, it } from 'node:test'
import { equal } from 'node:assert'
import { readInput } from '../shared.js'
import { solution1, solution2 } from './day2.js'

// Tests start as todo: they run and print the actual value, but don't fail the suite.
// Put in the expected value and drop `.todo` once the answer is accepted.
describe('2026/day2', () => {
  const demo = ``

  it.todo('demo 1', () => {
    equal(solution1(demo), 0)
  })

  it.todo('part 1', () => {
    equal(solution1(readInput(2026, 2)), 0)
  })

  it.todo('demo 2', () => {
    equal(solution2(demo), 0)
  })

  it.todo('part 2', () => {
    equal(solution2(readInput(2026, 2)), 0)
  })
})

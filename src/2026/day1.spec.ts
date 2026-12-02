import { describe, it } from 'node:test'
import { equal } from 'node:assert'
import { readInput } from '../shared.js'
import { solution1, solution2 } from './day1.js'

describe('2026/day1', () => {

  it('part 1', () => {
    equal(solution1(readInput(2026, 1)), 71020800)
  })

  it('part 2', () => {
    equal(solution2(readInput(2026, 1)), 0)
  })
})

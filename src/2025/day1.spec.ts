import { describe, it } from 'node:test'
import { equal } from 'node:assert'
import { solution1, solution2 } from './day1.js'
import { readInput } from '../shared.js'

describe('2025/day1', () => {
  it('demo 1', () => {
    const demo =
      'L68\n' +
      'L30\n' +
      'R48\n' +
      'L5\n' +
      'R60\n' +
      'L55\n' +
      'L1\n' +
      'L99\n' +
      'R14\n' +
      'L82'

    equal(solution1(50, demo), 3);
  })

  it('part 1', () => {
    equal(solution1(50, readInput(2025, 1)), 1154);
  })

  it('demo 2', () => {
    const demo = 'L68\n' +
      'L30\n' +
      'R48\n' +
      'L5\n' +
      'R60\n' +
      'L55\n' +
      'L1\n' +
      'L99\n' +
      'R14\n' +
      'L82'
    equal(solution2(50, demo), 6);
  })

  it('part 2', () => {
    equal(solution2(50, readInput(2025, 1)), 6392);
  })
})

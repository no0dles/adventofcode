import { describe, it } from 'node:test'
import { equal } from 'node:assert'
import {
  solution,
} from './day3.js'
import { readInput } from '../shared.js'

describe('2025/day3', () => {
  const demo =
    '987654321111111\n' +
    '811111111111119\n' +
    '234234234234278\n' +
    '818181911112111'

  it('demo 1', () => {
    equal(solution(demo), 357);
  })

  // it('part 1', () => {
  //   equal(solution(readInput(2025, 2), hasOneVariant), 5398419778);
  // })
  //
  // it('demo 2', () => {
  //   equal(solution( demo, hasAnyVariant), 4174379265);
  // })
  //
  // it('part 2', () => {
  //   equal(solution(readInput(2025, 2), hasAnyVariant), 15704845910);
  // })
})

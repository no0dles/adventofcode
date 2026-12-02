import { describe, it } from 'node:test'
import { equal } from 'node:assert'
import {
  hasOneVariant,
  hasAnyVariant,
  solution,
} from './day2.js'
import { readInput } from '../shared.js'

describe('2025/day2', () => {
  const demo =
    '11-22,95-115,998-1012,1188511880-1188511890,222220-222224,' +
    '1698522-1698528,446443-446449,38593856-38593862,565653-565659,' +
    '824824821-824824827,2121212118-2121212124';

  it('demo 1', () => {
    equal(solution(demo, hasOneVariant), 1227775554);
  })

  it('part 1', () => {
    equal(solution(readInput(2025, 2), hasOneVariant), 5398419778);
  })

  it('demo 2', () => {
    equal(solution( demo, hasAnyVariant), 4174379265);
  })

  it('part 2', () => {
    equal(solution(readInput(2025, 2), hasAnyVariant), 15704845910);
  })
})

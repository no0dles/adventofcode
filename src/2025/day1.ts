export function parse(content: string) {
  return content.split('\n').map(l => ({
    addtion: (l[0] === 'L' ? -1 : 1) * parseInt(l.substring(1), 0),
  }))
}

export function solution1(start: number, content: string): number {
  return parse(content).reduce((pos, current) => {
    const newPos = (100+pos.pos + current.addtion)%100;
    return {
      pos: newPos,
      count: newPos === 0 ? ++pos.count : pos.count,
    }
  }, { pos: start, count: 0 }).count;
}

export function * rotate(start: number, turn: number): Generator<number> {
  let current = start;
  const inc = turn > 0 ? 1 : -1;
  for (let i = 1; i <= Math.abs(turn); i++) {
    current += inc;
    if (current===-1) {
      current=99;
    } else if (current===100) {
      current=0;
    }
    yield current
  }
}
export function solution2(start: number, content: string): number {
  return parse(content).reduce((pos, current) => {
    let count = 0;
    let currentVal = pos.pos;
    for (const val of rotate(pos.pos, current.addtion)) {
      if(val === 0) {
        count++;
      }
      currentVal = val;
    }
    return {
      pos: currentVal,
      count: pos.count + count,
    }
  }, { pos: start, count: 0 }).count;
}
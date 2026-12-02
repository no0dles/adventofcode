export function parse(content: string) {
  return content.split('\n').map(l => parseInt(l))
}

export function sorted(content: string) {
  const lines = parse(content)
  const map = lines.reduce((map, item) => {
    if (!map.has(item)) {
      map.set(item, 1)
    } else {
      map.set(item, map.get(item) + 1)
    }
    return map
  }, new Map<number, number>())
  return [...map.entries()].sort(([, v1], [, v2]) => v1 - v2)
}

export function solution1(content: string): number {
  return sorted(content).slice(-3).reduce((v, [c]) => v * c, 1)
}

export function solution2(content: string): number {
  return sorted(content)
    .slice(0, 3)
    .reduce((v, [c]) => v * c, 1)
}

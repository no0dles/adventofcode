export function parse(content: string) {
  return content.split('\n').map(l => l.split('').map(i => parseInt(i)))
}

export function solution(content: string): number {
  return parse(content).reduce((acc, current) => {
    const highest = getHighest(current, 2);
    return acc + highest;
  }, 0);
}

function getHighest(line: number[], take: number): number {
  const stack = [];

  for (let i = 0; i<line.length; i++) {

  }
}
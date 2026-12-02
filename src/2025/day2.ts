export function parse(content: string) {
  return content.split(',').map(l => ({
    left: parseInt(l.split('-')[0]),
    right: parseInt(l.split('-')[1]),
  }))
}

export function solution(content: string, isInvalid: (val: number) => boolean): number {
  return parse(content).reduce((pos, current) => {
    let addition = 0;
    for (const val of iterateIds(current.left, current.right)) {
      if (isInvalid(val)) {
        addition+=val;
      }
    }
    return pos + addition;
  }, 0);
}

export function hasOneVariant(val: number) {
  const text = val.toString();
  if (text.length%2) {
    return false;
  } else {
    return repeats(text, text.length/2);
  }
}

export function hasAnyVariant(val: number) {
  const text = val.toString();
  for (let len = 1; len <= text.length/2; len++) {
    if (repeats(text, len)) {
      return true;
    }
  }
  return false;
}

export function repeats(text: string, len: number) {
  const pattern = text.substring(0, len);
  for (let j = len; j<text.length; j+=len) {
    if (text.substring(j, len+j) !== pattern) {
      return false;
    }
  }
  return true;
}


export function * iterateIds(start: number, end: number):Generator<number> {
  for(let i = start; i <= end; i++) {
    yield i;
  }
}
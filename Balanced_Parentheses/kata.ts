const CLOSERS: Record<string, string> = { ")": "(", "}": "{", "]": "[" };
const OPENERS = new Set(Object.values(CLOSERS));

export function isBalanced(input: string): boolean {
  const stack: string[] = [];

  for (const char of input) {
    if (OPENERS.has(char)) {
      stack.push(char);
    } else if (char in CLOSERS) {
      if (stack.pop() !== CLOSERS[char]) return false;
    }
  }
  return stack.length === 0;
}

const below20 = [
  "",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
];

const tens = [
  "",
  "",
  "twenty",
  "thirty",
  "forty",
  "fifty",
  "sixty",
  "seventy",
  "eighty",
  "ninety",
];

const magnitudes: [number, string][] = [
  [1_000_000_000, "billion"],
  [1_000_000, "million"],
  [1_000, "thousand"],
];

export function numberName(n: number): string {
  if (n < 20) return below20[n];
  if (n < 100) {
    const remainder = n % 10;
    return (
      tens[Math.floor(n / 10)] + (remainder ? " " + below20[remainder] : "")
    );
  }
  for (const [scale, name] of magnitudes) {
    if (n >= scale) {
      const remainder = n % scale;
      return (
        numberName(Math.floor(n / scale)) +
        " " +
        name +
        (remainder ? ", " + numberName(remainder) : "")
      );
    }
  }
  const remainder = n % 100;
  return (
    below20[Math.floor(n / 100)] +
    " hundred" +
    (remainder ? " and " + numberName(remainder) : "")
  );
}

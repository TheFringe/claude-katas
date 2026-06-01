import { describe, it, expect } from "vitest";
import { numberName } from "./kata";

describe("Number_Names", () => {
  it.each([
    [1, "one"],
    [2, "two"],
    [11, "eleven"],
    [20, "twenty"],
    [99, "ninety nine"],
    [100, "one hundred"],
    [112, "one hundred and twelve"],
    [1000, "one thousand"],
    [1000000, "one million"],
    [
      43112603,
      "forty three million, one hundred and twelve thousand, six hundred and three",
    ],
    [
      2134978560,
      "two billion, one hundred and thirty four million, nine hundred and seventy eight thousand, five hundred and sixty",
    ],
  ] as const)("converts %i to '%s'", (n, expected) => {
    expect(numberName(n)).toBe(expected);
  });
});

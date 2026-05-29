import { describe, it, expect } from "vitest";
import { shuffle } from "./kata";

describe("Fisher_Yates_Shuffle", () => {
  it("returns an empty array when given an empty array", () => {
    expect(shuffle([])).toEqual([]);
  });

  it("returns an array with the same item when given a single-element array", () => {
    expect(shuffle([42])).toEqual([42]);
  });

  it("does not return the original array reference", () => {
    const input = [1, 2, 3];
    expect(shuffle(input)).not.toBe(input);
  });

  it("produces different orderings across multiple runs", () => {
    const input = [1, 2, 3, 4, 5, 6, 7, 8];
    const results = Array.from({ length: 10 }, () => shuffle([...input]));
    const someResultDiffers = results.some(
      (r) => JSON.stringify(r) !== JSON.stringify(input),
    );
    expect(someResultDiffers).toBe(true);
  });

  it("preserves all elements after shuffling", () => {
    const input = [1, 2, 3, 4, 5];
    const result = shuffle([...input]);
    expect(result).toHaveLength(input.length);
    expect(result.toSorted()).toEqual(input.toSorted());
  });
});

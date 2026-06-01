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

  it("permutes elements according to rng values", () => {
    // rng always returns 0 → always swaps current index with index 0
    // [1,2,3]: i=2 swap(2,0)→[3,2,1], i=1 swap(1,0)→[2,3,1]
    expect(shuffle([1, 2, 3], () => 0)).toEqual([2, 3, 1]);
  });

  it("preserves all elements after shuffling", () => {
    const input = [1, 2, 3, 4, 5];
    const result = shuffle([...input]);
    expect(result).toHaveLength(input.length);
    expect(result.toSorted()).toEqual(input.toSorted());
  });
});

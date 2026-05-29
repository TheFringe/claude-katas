import { describe, it, expect } from "vitest";
import { isBalanced } from "./kata";

describe("Balanced_Parentheses", () => {
  it("returns false for a single opening parenthesis", () => {
    expect(isBalanced("(")).toBe(false);
  });

  it("returns true for an empty string", () => {
    expect(isBalanced("")).toBe(true);
  });

  it("returns true for a matched pair", () => {
    expect(isBalanced("()")).toBe(true);
  });

  it("returns false for mismatched order )(", () => {
    expect(isBalanced(")(")).toBe(false);
  });

  it("returns true for nested brackets [{()}]", () => {
    expect(isBalanced("[{()}]")).toBe(true);
  });

  it("returns false for overlapping brackets ({)}", () => {
    expect(isBalanced("({)}")).toBe(false);
  });

  it("returns false for {{)(}} where ) appears before its opening (", () => {
    expect(isBalanced("{{)(}}")).toBe(false);
  });

  it("returns false for a single unmatched [", () => {
    expect(isBalanced("[")).toBe(false);
  });

  it("returns true for sequential pairs {}([])", () => {
    expect(isBalanced("{}([])")).toBe(true);
  });

  it("returns true for strings with non-bracket characters", () => {
    expect(isBalanced("hello (world)")).toBe(true);
  });
});

import { describe, it, expect } from "vitest";
import { LinkedList } from "./kata";

describe("LinkedList", () => {
  it("isEmpty returns true for a new list", () => {
    const list = new LinkedList<number>();
    expect(list.isEmpty()).toBe(true);
  });

  it("size returns 0 for a new list", () => {
    const list = new LinkedList<number>();
    expect(list.size()).toBe(0);
  });

  it("isEmpty returns false after push", () => {
    const list = new LinkedList<number>();
    list.push(1);
    expect(list.isEmpty()).toBe(false);
  });

  it("size returns 1 after push", () => {
    const list = new LinkedList<number>();
    list.push(1);
    expect(list.size()).toBe(1);
  });

  it("peek returns the front value", () => {
    const list = new LinkedList<number>();
    list.push(1);
    expect(list.peek()).toBe(1);
  });

  it("peek returns the most recently pushed value", () => {
    const list = new LinkedList<number>();
    list.push(1);
    list.push(2);
    expect(list.peek()).toBe(2);
  });

  it("pop returns the front value", () => {
    const list = new LinkedList<number>();
    list.push(1);
    expect(list.pop()).toBe(1);
  });

  it("pop exposes the next value", () => {
    const list = new LinkedList<number>();
    list.push(1);
    list.push(2);
    list.pop();
    expect(list.peek()).toBe(1);
  });

  it("pop decrements the size", () => {
    const list = new LinkedList<number>();
    list.push(1);
    list.push(2);
    list.pop();
    expect(list.size()).toBe(1);
  });

  it("pop throws on an empty list", () => {
    const list = new LinkedList<number>();
    expect(() => list.pop()).toThrow();
  });

  it("toArray returns all values front to back", () => {
    const list = new LinkedList<number>();
    list.push(1);
    list.push(2);
    list.push(3);
    expect(list.toArray()).toEqual([3, 2, 1]);
  });
});

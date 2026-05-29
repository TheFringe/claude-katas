# Kata: Linked_List

## Difficulty

⭐⭐ Intermediate

## Problem

Implement a singly linked list supporting the following operations:

- **push(value)** — add a value to the front of the list
- **pop()** — remove and return the value from the front; throws if empty
- **peek()** — return the front value without removing it; throws if empty
- **isEmpty()** — return true if the list has no elements
- **size()** — return the number of elements in the list
- **toArray()** — return all values as an array, front to back

### Examples

```
list = new LinkedList()
list.isEmpty()      → true
list.push(1)
list.push(2)
list.peek()         → 2
list.size()         → 2
list.pop()          → 2
list.toArray()      → [1]
list.pop()          → 1
list.isEmpty()      → true
list.pop()          → throws
```

## TDD Approach

Work through this kata using the red-green-refactor cycle:

1. **Red**: Write a failing test for the simplest case
2. **Green**: Write minimal code to pass
3. **Refactor**: Clean up while keeping tests green
4. **Repeat**: Add the next test case

## Source

Custom kata

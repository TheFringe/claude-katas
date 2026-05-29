# Kata: Fisher_Yates_Shuffle

## Difficulty
⭐ Beginner

## Problem

Implement the Fisher-Yates shuffle algorithm, which produces an unbiased random permutation of an array — every permutation is equally likely.

### Algorithm

Iterate backward through the array. For each position `i` (from the last index down to 1), pick a random index `j` where `0 <= j <= i`, then swap `array[i]` with `array[j]`.

```
for i from n-1 down to 1:
    j = random integer where 0 <= j <= i
    swap array[i] and array[j]
```

### Requirements

1. Shuffle an array **in-place** (or return a new shuffled copy)
2. Every permutation must be equally likely (unbiased)
3. Works for arrays of any length, including empty and single-element arrays

### Examples

```
shuffle([1, 2, 3, 4, 5]) → some permutation, e.g. [3, 1, 5, 2, 4]
shuffle([])              → []
shuffle([42])            → [42]
```

## TDD Approach

Work through this kata using the red-green-refactor cycle:

1. **Red**: Write a failing test for the simplest case
2. **Green**: Write minimal code to pass
3. **Refactor**: Clean up while keeping tests green
4. **Repeat**: Add the next test case

Suggested progression:
- Empty array returns empty array
- Single element returns same element
- All elements from original are present in result (no additions/deletions)
- Length is preserved
- Statistical bias test: run many shuffles and verify distribution is roughly uniform

## Source

[cyber-dojo: Fisher_Yates_Shuffle](https://cyber-dojo.org)

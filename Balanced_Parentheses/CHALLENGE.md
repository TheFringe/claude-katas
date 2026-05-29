# Kata: Balanced_Parentheses

## Difficulty

⭐⭐ Intermediate

## Problem

Validate whether parentheses, brackets, and braces in a string are properly balanced.

The program must handle three delimiter types:
- Parentheses: `()`
- Brackets: `[]`
- Braces: `{}`

### Examples

**Unbalanced:**
- `{{)(}}` — closing parenthesis appears before its opening counterpart
- `({)}` — delimiters overlap incorrectly; parentheses and braces don't properly nest

**Balanced:**
- `[({})]`
- `{}([])`
- `{()}[[{}]]`

## TDD Approach

Work through this kata using the red-green-refactor cycle:

1. **Red**: Write a failing test for the simplest case
2. **Green**: Write minimal code to pass
3. **Refactor**: Clean up while keeping tests green
4. **Repeat**: Add the next test case

## Source

[cyber-dojo: Balanced_Parentheses](https://cyber-dojo.org)

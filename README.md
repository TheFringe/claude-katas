# Kata

A TypeScript kata workspace for TDD practice. Each kata is self-contained with a challenge description, solution, and test suite.

## Stack

- **TypeScript** (ESM)
- **Vitest** for tests
- **typescript-eslint** for linting

## Running tests

```sh
# All katas
npx vitest

# Single kata
npx vitest Balanced_Parentheses/kata.test.ts

# By test name
npx vitest -t "test name"
```

## Katas

| Kata | Description |
|------|-------------|
| [Balanced_Parentheses](./Balanced_Parentheses/) | Validate that brackets/parentheses are correctly nested and balanced |
| [Fisher_Yates_Shuffle](./Fisher_Yates_Shuffle/) | Implement an unbiased in-place array shuffle |
| [Linked_List](./Linked_List/) | Build a singly linked list with standard operations |
| [Number_Names](./Number_Names/) | Convert integers to British English words |

## Layout

```
{KataName}/
  CHALLENGE.md   # problem statement
  kata.ts        # solution
  kata.test.ts   # tests
```

## Adding a kata

Use the `/kata` slash command in Claude Code to generate a new kata with boilerplate, or create the three files above manually.

## Credits

The `.claude/commands` slash commands and TDD skill (`/tdd`, `/red`, `/green`, `/refactor`) are adapted from [wbern/agent-instructions](https://github.com/wbern/agent-instructions).

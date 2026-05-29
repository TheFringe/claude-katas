# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Purpose

This is a kata/practice workspace for coding exercises and experiments.

## Stack

**TypeScript + Vitest**

- Run all tests: `npx vitest`
- Run a single test file: `npx vitest kata.test.ts`
- Run a specific test by name: `npx vitest -t "test name"`

## Kata Layout

Each kata lives in its own directory named after the kata (e.g. `Fisher_Yates_Shuffle/`). When generating a kata, create all files inside that directory:

```
{KataName}/
  CHALLENGE.md
  kata.ts
  kata.test.ts
```

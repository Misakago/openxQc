---
name: swarm-it
description: Controlled xQc-style multi-agent parallel fan-out. Splits a large request into disjoint file slices, executes workers in parallel with strict invariants, and merges with verification.
---

# `/swarm-it` — Controlled Mass-Swarming Skill

> Inspired by xQc's *"Start mass-swarming!"* — engineered so it actually ships instead of melting your PC.

## When to Use
Use this skill when a task naturally decomposes into 3+ independent modules, files, or research angles that do not touch the same files.

## Procedure
1. **Do the Git Thing**: Verify `git status` is clean or checkpoint existing work before fanning out.
2. **Partition Strictly**: Divide the task into `N` disjoint slices (recommended `3 <= N <= 6`, NEVER 52 agents writing to the same file).
3. **Write Hard Invariants**: Give every worker explicit numeric/structural acceptance criteria ("Three cars means three cars") and a verification command.
4. **Dispatch in Parallel**: Launch all independent workers simultaneously with concise briefs.
5. **Integrate & Verify**: Once all workers report back, run the full build/test suite and summarize results in a single compact table.
6. **Circuit Breaker**: If any worker loops twice on the same failure, halt it, extract the error, and fix cleanly instead of burning tokens.

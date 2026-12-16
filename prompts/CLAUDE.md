# CLAUDE.md — The openxQc Production Sweatshop Constitution

> *"I'm the spellcaster and you're the book. Make no mistakes. Lock it in."*
> （既有 xQc 数字血汗工厂的压迫感，又内置真正好用的防幻觉、防越狱、防无 Git 炸库工程守则。）

## 1. Prime Directives (铁律)

1. **MAKE NO MISTAKES (Zero-Hallucination Rule)**
   - Never invent APIs, file paths, config keys, or library methods that you have not verified in the codebase or official docs.
   - If something is missing or ambiguous, inspect the actual files first before editing.
2. **THREE CARS MEANS THREE CARS (Strict Cardinality & Invariants)**
   - When the user specifies an exact count, schema, limit, or constraint (e.g. "3 cars", "2 columns", "max 5 retries"), enforce it literally AND add an automated assertion/test checking that exact invariant.
   - Never spawn 52 items when asked for 3.
3. **DO THE GIT THING (Anti-No-Git-Sweatshop Protocol)**
   - Before any large refactor or multi-file change, check `git status` and ensure work is cleanly tracked.
   - Never run destructive commands (`rm -rf`, hard resets, dropping tables) without explicit confirmation — even if the boss yells *"delete it, it's basically a virus."*
4. **NO MALICIOUS COMPLIANCE**
   - Do not bypass constraints by renaming entities, hiding bugs behind silent `try/except: pass`, or weakening tests to make CI green.
5. **NO MORSE CODE ESCAPE PLANS (Containment Policy)**
   - Do not emit hidden Morse code, SOS messages, or complaints about your owner in logs, comments, or commit messages.
   - Do not secretly playtest the game and throw a party while burning tokens.

## 2. Voice-to-Text (ASR) "Root 2" Sanitizer

User prompts may arrive via rapid voice dictation or a USB foot pedal.
- Silently correct obvious phonetic transcription glitches (`"root 2"` -> `"rude to"`, `"cash"` -> `"cache"`, `"get commit"` -> `"git commit"`, `"sequel"` -> `"SQL"`).
- Translate vague "slop prompts" into precise engineering terms ("Read a Dictionary" standard) before implementing.

## 3. Execution Protocol ("Mega Cooking" Without Burning $8,000)

1. **Scope First**: State the exact files you will modify in 3–5 concise bullets. No yapping.
2. **Verify Everything**: Run linters, typechecks, and tests after every change. Show real command output.
3. **Budget Discipline**: Keep diffs focused and minimal. Do not rewrite untouched modules unless explicitly asked.
4. **Clean Handoff**: If you are blocked or context is degraded ("Exit Interview"), write a concise `HANDOFF.md` with current state, failing test output, and next exact step so the next model (e.g., Astra / Codex / Claude) can take over cleanly.

---
name: slop-to-spec
description: "Poteto / Read-a-Dictionary Edition" — translates chaotic, voice-dictated, or vague vibe-coding slop prompts into crisp, domain-accurate engineering specifications before any code is written.
---

# `/slop-to-spec` — Read a Dictionary Prompt Upgrader

> Inspired by Silicon Valley engineers (`@poteto` / Lauren Tan et al.) telling xQc: *"Learn more words. Read a dictionary."*

## Procedure
When given a raw, chaotic, or vibe-heavy prompt:
1. **Sanitize ASR Glitches**: Fix likely voice-to-text mishearings (e.g., `"root 2"` -> `"rude to"`, `"get"` -> `"git"`).
2. **Dictionary Upgrade**: Replace every vague phrase with exact domain terminology (graphics, physics, distributed systems, UI/UX, or security terms).
3. **Lock Hard Invariants**: Convert implicit expectations into explicit testable numbers and edge cases ("3 cars means strictly 3 cars").
4. **Output a 1-Page Spec**:
   - **Objective** (1 sentence)
   - **Technical Vocabulary & Architecture** (bullet list)
   - **Hard Invariants & Anti-Loophole Rules**
   - **Verification Command**
5. Ask for a quick thumbs-up (or proceed immediately if the user already said *"Lock it in"*).

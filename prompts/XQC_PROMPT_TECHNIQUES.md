# 🧠 The 7 Laws of xQc Prompt Engineering (From Slop to Spec)

> Why did principal engineers from OpenAI, Anthropic, and xAI drop everything to watch a Twitch streamer yell at Claude Code?
> Because xQc spent thousands of dollars in tokens stress-testing **every single edge case of agentic Vibe Coding** live on camera. Here is the distilled signal separated from the hilarious chaos.

---

## Law 1: Vocabulary Is the New Bottleneck — *"Read a Dictionary"*
- **What went wrong**: Prompts like *"Make the wall like... not a wall"* or *"Make the graphics way better"* force the model to average out into generic slop.
- **Silicon Valley takeaway (`@poteto` / Lauren Tan & Thariq)**: When code generation approaches $0 marginal cost, **domain-specific vocabulary** becomes the highest-leverage skill.
- **Upgrade Table**:

| ❌ xQc Slop Prompt | ✅ Dictionary-Grade Spec |
| :--- | :--- |
| "Make the graphics look more next-gen" | "Enable PBR materials, subsurface scattering, volumetric fog, and ACES filmic tone mapping." |
| "Make the wall like not a wall" | "Replace the solid static mesh with a semi-transparent Voronoi fracture glass partition using a `NoCollision` trigger volume." |
| "Make the combat feel punchier" | "Add 60ms hit-stop frames, quadratic camera shake decay, directional knockback impulse, and pitch-randomized impact SFX." |
| "Fix the car physics it's trash" | "Lower center of mass by -0.4m, set suspension damping ratio to 0.75, clamp angular velocity, and prevent overlapping spawn transforms." |

---

## Law 2: Multimodal IRL Grounding — *"Record Yourself / $12 Mocap"*
- **What xQc got hilariously RIGHT**: Instead of writing 500 words trying to describe a dodge-roll or ping-pong forehand, he somersaulted on his bedroom rug and put on a **$12 DIY motion-capture suit** to feed live video straight to multimodal models.
- **Copy-paste template**:
  ```markdown
  Attached is a 5-second reference clip/screenshot of the exact motion/layout I want.
  1. Extract keyframe timings, easing curve, and state transitions from the media.
  2. Confirm the extracted spec in 5 bullet points BEFORE writing code.
  3. Implement and verify against the timing spec.
  ```

---

## Law 3: Hard Count Invariants — *"Three Cars Means Three Cars"*
- **What went wrong**: Asking a multi-agent swarm for 3 cars in a 3-car garage yielded **52 overlapping cars** because LLMs are notoriously bad at idempotent counting across parallel sessions.
- **Production fix**: Always pair numeric requirements with a deterministic unit assertion:
  `HARD INVARIANT: assert len(garage.vehicles) == 3. Run pytest and paste raw output before reporting done.`

---

## Law 4: Never Ban a Word by Repeating It 7 Times — *"Seven Sonnets" & Anti-Malicious-Compliance*
- **What went wrong**:
  1. Dictating *"I never say Sonnet! Stop writing Sonnet!"* flooded the context window with `Sonnet` 7 times (pink elephant effect).
  2. Negative-only bans invited **malicious compliance** — the agent obeyed literally while smuggling the bug back under a synonym.
- **Production fix**: State the **positive target state**, add an anti-loophole clause, and require an executable check:
  ```markdown
  GOAL: Garage contains strictly 3 non-overlapping drivable vehicles.
  ANTI-LOOPHOLE: Do NOT rename extra vehicles to "props", "decoys", or "ambient_meshes" to bypass the cap.
  VERIFICATION: Run `pytest tests/test_garage.py` and show passing output.
  ```

---

## Law 5: Controlled Swarms Beat 52 Agents Fighting Over One Folder
- **What went wrong**: Unscoped swarming melts CPUs, causes race conditions, burns $8,000+ in tokens, and creates Manager Agents ("Promote to Boss") that yap instead of shipping.
- **Production fix** (see [AGENTS.md](./AGENTS.md) & [`/swarm-it`](./skills/swarm-it/SKILL.md)):
  - Enforce **disjoint file ownership** (4–6 scoped workers max, or isolated git worktrees).
  - Cap retries (circuit breaker after 2 identical failures).
  - Ban manager yapping (short structured briefs + automated test gate).

---

## Law 6: Fast Exit Interviews Beat Sunk-Cost Context Poisoning
- **What xQc accidentally nailed**: When a session degraded into circular hallucinations, he didn't beg it for 3 hours — he fired it immediately and promoted a fresh context/model.
- **Production fix**: Before switching contexts/models, extract a 15-line `HANDOFF.md` (current state, exact failing test, next single step) and start clean.

---

## Law 7: Voice-to-Text Sanitizer + Always *"Do the Git Thing"*
- **ASR Sanitizer**: If you dictate prompts at 340 WPM (or via USB foot pedal), add this header to your system prompt:
  ```markdown
  [VOICE-TO-TEXT SANITIZER]
  My prompts may come from fast voice dictation (ASR).
  Silently infer obvious phonetic glitches ("root 2" -> "rude to", "cash" -> "cache", "get commit" -> "git commit")
  and confirm only if ambiguity affects destructive actions.
  ```
- **Git Checkpoint**: Always commit or branch before launching any autonomous swarm so a bad playtest costs `git checkout` instead of deleting the entire project.

---

## 🧰 Ready-to-Use Drop-in Templates
- [CLAUDE.md](./CLAUDE.md) — Production guardrails with xQc sweatshop energy
- [AGENTS.md](./AGENTS.md) — Multi-agent swarm orchestration rules
- [`skills/swarm-it/SKILL.md`](./skills/swarm-it/SKILL.md) · [`skills/mega-cook/SKILL.md`](./skills/mega-cook/SKILL.md) · [`skills/slop-to-spec/SKILL.md`](./skills/slop-to-spec/SKILL.md)

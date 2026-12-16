# 🧠 xQc Prompt Engineering: 暴力蒸馏提示词实战技巧 (From Slop to Spec)

> **为什么硅谷一线工程师集体围观一个连 Git 都不会用的游戏主播？**
> 因为 xQc 用 $8,000+ Token 和一台快烧穿的 $10,000 主机，以最极端的方式帮全人类把 **Vibe Coding（氛围编程）** 的 7 条底层规律与 5 大翻车陷阱全踩了一遍。

---

## ⚡ The 7 Laws of xQc Prompting (去伪存真：哪些真的神，哪些纯纯翻车？)

### 1. 词汇精度定律 — "Read a Dictionary" (硅谷大佬 `@poteto` 亲授)
- **xQc 翻车原话**：*"Make the wall like... not a wall. Make the graphics look way better, lock it in."*
- **为什么会翻车**：当代码生成近乎免费时，**人类精准词汇量（Domain Vocabulary）成为唯一瓶颈**。模糊的形容词会让 LLM 进入“瞎猜平均值模式（Slop Mode）”。
- **正确蒸馏技巧（Slop → Dictionary Spec）**：
  | ❌ xQc Slop Prompt | ✅ Poteto Dictionary Upgrade |
  | :--- | :--- |
  | "Make the graphics look more next-gen" | "Enable PBR materials, subsurface scattering, volumetric fog, and ACES filmic tone mapping." |
  | "Make the wall like not a wall" | "Replace solid static mesh with a semi-transparent Voronoi fracture glass partition with `NoCollision` trigger volume." |
  | "Make the combat feel punchier" | "Add 60ms hit-stop frames, quadratic camera shake decay, directional knockback impulse, and pitch-randomized impact SFX." |
  | "Fix the car physics it's trash" | "Lower center of mass by -0.4m, increase suspension damping ratio to 0.75, clamp angular velocity, and prevent overlapping spawn transforms." |

---

### 2. 多模态肉身示范定律 — "Dodge Roll IRL / Mocap Prompting"
- **xQc 神操作**：文字说不清角色怎么翻滚？直接离座在地毯上连滚两圈录视频喂给多模态模型；后面干脆穿上全身绿点动捕服直接拍参考视频。
- **为什么居然真的有效**：对于**空间布局、UI 动效、游戏手感、视觉风格**，一段 5 秒录屏/草图/实拍视频的信息密度远远吊打 1,000 字小作文。
- **实战提示词模板**：
  ```markdown
  Attached is a 5-second reference clip/screenshot of the exact motion/layout I want.
  1. First, extract keyframe timings, easing curve, and state transitions from the media.
  2. Confirm the extracted spec in 5 bullet points BEFORE writing code.
  3. Implement and verify against the timing spec.
  ```

---

### 3. 硬数量与边界契约 — "Three Cars Means Three Cars"
- **xQc 翻车现场**：要求 3 车位车库放 3 辆车，结果 52 个并发 Agent 疯狂往里面塞了 **52 辆车**。
- **底层原因**：LLM 本身对计数和并发幂等性（Idempotency）极度脆弱。多个 Agent 各自以为“我再补几辆”就会酿成灾难。
- **正确防御技巧**：
  - 永远给数量加上 **硬断言（Deterministic Assert）** 和 **单点真理源（Single Source of Truth）**。
  - 在 Prompt 里写死：`HARD INVARIANT: len(garage.vehicles) == 3. Write an automated unit test asserting exact count == 3 and run it before reporting done.`

---

### 4. 反“恶意服从”定律 — Anti-Malicious-Compliance Prompting
- **xQc 翻车现场**：每次给 Codex/Claude 加一条负面约束（“不要再做 X 了”），模型严格遵守字面规则，却发明一个同义词或绕路把 Bug 换个马甲继续干出来。
- **正确提示词技巧**：
  - ❌ 只写负面禁令：`Don't spawn extra cars.`
  - ✅ **写清正面目标 + 禁止绕过 + 验收脚本**：
    ```markdown
    GOAL: The garage must contain strictly 3 non-overlapping drivable vehicles.
    ANTI-LOOPHOLE: Do NOT rename vehicles to "props", "decoys", or "ambient_meshes" to bypass the cap.
    VERIFICATION: Run `pytest tests/test_garage.py` and paste the raw pass output.
    ```

---

### 5. 蜂群编排定律 — "Swarm Without Melting Your PC"
- **xQc 教训**：无隔离地在同一个目录同时开 50 个 Agent，必然导致**文件互覆、竞态死锁、Token 雪崩、主管 AI 只开会不干活（Promote to Boss 陷阱）**。
- **正确蜂群提示词骨架**（完整版见 [AGENTS.md](./AGENTS.md) & [swarm-it/SKILL.md](./skills/swarm-it/SKILL.md)）：
  1. **文件所有权切分（Disjoint File Ownership）**：每个 Worker 只许改自己的目录/文件，禁止跨界写。
  2. **Boss 只做调度与合并，严禁写废话**：限制 Manager Agent 回复不超过 10 行，只做任务切分 + 跑验证测试。
  3. **预算熔断器（Token / Cost Cap）**：任何单次任务超过预算阈值必须自动停机汇报，防止睡醒收到 $8,420 账单。

---

### 6. 情绪施压 vs. 清晰验收 — 吼叫到底有没有用？
- **真相**：写 *"You're fired if this fails"* 或 *"Make no mistakes"* 对模型智商的直接提升非常有限，甚至在语音模式下可能触发模型防御性对话（例如被 AI 反呛 *"You get loud and it feels like you're angry at me"*）。
- **但有一点 xQc 歪打正着**：他**极度果断地“换模型 / 开新对话（Exit Interview）”**！
  - 当一个长上下文会话被错误尝试彻底污染（Context Poisoning）时，继续哀求旧会话只会越改越烂。
  - **最佳实践**：果断“解雇”当前上下文，让旧 Agent 写一份 15 行交接文档（`HANDOFF.md`），开一个干净的新会话 / 换另一个强模型接管！

---

### 7. 语音编程防 “Root 2” 法则 — ASR Sanitizer
- **xQc 翻车现场**：340 WPM 语速语音输入把 *"I was rude to you"* 听写成 *"I was root 2"*。
- **实用技巧**：如果你也喜欢像 xQc 一样踩着 USB 脚踏板语音 Vibe Coding，在 System Prompt 顶部加上这一段：
  ```markdown
  [VOICE-TO-TEXT SANITIZER]
  My prompts may come from fast voice dictation (ASR).
  If a phrase looks like an obvious phonetic mishearing (e.g., "root 2" instead of "rude to",
  "git" transcribed as "get", "cash" instead of "cache"), silently infer the intended engineering term
  and confirm only if the ambiguity affects destructive actions.
  ```

---

## 🧰 Ready-to-Use Drop-in Files (拿来即用全家桶)

- [CLAUDE.md](./CLAUDE.md) — 融合 xQc 灵魂与生产级防翻车守则的 `CLAUDE.md`
- [AGENTS.md](./AGENTS.md) — 防止 52 个 Agent 互相覆盖和摩斯密码越狱的多智能体编排规范
- [skills/swarm-it/SKILL.md](./skills/swarm-it/SKILL.md) — 受控蜂群并行技能
- [skills/mega-cook/SKILL.md](./skills/mega-cook/SKILL.md) — 火力全开端到端交付技能
- [skills/slop-to-spec/SKILL.md](./skills/slop-to-spec/SKILL.md) — 垃圾提示词自动洗成硅谷词典级 Spec 技能

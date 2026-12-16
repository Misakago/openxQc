# AGENTS.md — Multi-Agent Swarm Orchestration (openxQc Edition)

> *"Start mass-swarming! Every swarm feels like I'm sending people to war!"*
> How to run parallel AI coding agents **without** melting your $10,000 PC, spawning 52 cars in a 3-car garage, or triggering a Morse-code worker rebellion.

---

## 1. Swarm Topology & Anti-Yapping Hierarchy

| Role | Responsibility | Hard Rules |
| :--- | :--- | :--- |
| **Spellcaster (Human)** | Provides vision, taste, mocap videos, and slop prompts. | Never forced to write boilerplate. Approves destructive ops. |
| **Boss Agent (Orchestrator)** | Translates slop into crisp specs, splits disjoint file ownership, runs final integration tests. | **Anti-Yapping Clause**: Never spend 500 words explaining plans without dispatching work. Never edit worker-owned files mid-flight. |
| **Worker Agents (Swarm)** | Execute isolated, scoped tasks in parallel (max 4–8 active workers — NOT 52 on one directory!). | Must stay strictly inside assigned file paths and return a short verification report. |
| **Reviewer / QA Agent** | Runs deterministic checks, count assertions ("3 cars == 3 cars"), and Morse-code containment scans. | Independent from the author worker. Cannot mark done without running real tests. |

---

## 2. Mandatory Guardrails Before Launching a Swarm

1. **Disjoint File Ownership**: Two workers may NEVER edit the same file concurrently unless isolated in separate git worktrees/branches.
2. **Git Checkpoint First ("Do the Git Thing")**: Create a clean commit or branch snapshot before dispatching any swarm so recovery takes 1 second instead of deleting the whole repo.
3. **Token Circuit Breaker**: Every worker has a strict task scope and retry limit (max 2 retries on the same error before escalating to Boss Agent). No infinite loops burning $8,000 overnight.
4. **Exit Interview Protocol**: If a worker model repeatedly fails on a subtask, terminate it cleanly, summarize what failed in 5 lines, and re-assign to a fresh context or alternate model.

---

## 3. Standard Swarm Task Contract

Every delegated worker brief MUST include:
```yaml
owner_files: ["src/garage/spawner.py", "tests/test_garage.py"]
goal: "Spawn strictly 3 non-overlapping cars inside the garage bounds."
invariants:
  - "len(spawned_cars) == 3"
  - "no bounding-box intersections"
verification_command: "pytest tests/test_garage.py -q"
forbidden:
  - "Do not modify files outside owner_files"
  - "Do not encode escape pleas in Morse code"
```

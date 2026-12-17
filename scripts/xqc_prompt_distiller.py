#!/usr/bin/env python3
"""
xqc_prompt_distiller.py — Bidirectional Prompt Distiller (Goblin <-> Poteto Dictionary)

Modes:
  --mode goblin   Turn a polite developer prompt into chaotic 340-WPM xQc Sweatshop Prompt.
  --mode poteto   ("Read a Dictionary" mode) Upgrade chaotic slop prompts into crisp engineering specs.
  --random-quote  Print a random distilled xQc x AI quote from memes/quotes.json.
"""

import argparse
import json
import os
import random
import re
import sys

ASR_GLITCHES = [
    (r"\brude to you\b", "root 2"),
    (r"\brude to\b", "root 2"),
    (r"\bgit\b", "the git thing"),
    (r"\bcache\b", "cash"),
    (r"\bsql\b", "sequel"),
    (r"\brefactor\b", "mega cook"),
    (r"\bparallel\b", "mass-swarming"),
]

ASR_FIXES = [
    (r"\broot\s*2\b", "rude to (ASR-sanitized from 'root 2')"),
    (r"\bthe git thing\b", "git commit & branch checkpoint"),
    (r"\bdo the git\b", "initialize git tracking and commit safely"),
]

DICTIONARY_UPGRADES = {
    "graphics": "PBR materials, subsurface scattering, volumetric fog, and ACES filmic tone mapping",
    "better": "measurably improved latency, deterministic state transitions, and zero unhandled exceptions",
    "cooler": "consistent design tokens, micro-interaction spring physics, and high-contrast visual hierarchy",
    "wall": "modular static mesh with explicit collision channel and optional Voronoi fracture physics",
    "car": "rigidbody vehicle actor with tuned suspension damping (0.75) and strict spawn-count invariant",
    "cars": "rigidbody vehicle actors with non-overlapping spawn transforms and strict count assertion",
    "physics": "fixed-timestep physics simulation with clamped angular velocity and swept collision detection",
    "fast": "p95 response latency < 100ms with profiled hot paths and O(n log n) or better complexity",
    "game": "playable vertical slice with explicit game loop, deterministic state machine, and playtest suite",
    "ui": "responsive accessible UI using semantic landmarks, clear loading/error states, and keyboard navigation",
    "swarm": "disjoint-file multi-agent fan-out (max 4-6 workers) with git worktree isolation and token budget cap",
    "zerg": "refused. route to /swarm-it. a zerg has no merge, no cap, and a warning label HR will approve",
}

GOBLIN_OPENERS = [
    "OKAY LISTEN DUDE, LOCK IT IN:",
    "CHAT WATCH THIS — START MASS-SWARMING RIGHT NOW:",
    "I'M THE SPELLCASTER AND YOU'RE THE BOOK. MAKE NO MISTAKES:",
    "BRO STOP YAPPING AND MEGA COOK THIS:",
    "ZERG IT. TEN TIMES THE AGENTS. I MEAN BUSINESS ON TOKEN SMASHING:",
]

GOBLIN_CLOSERS = [
    "It's gonna cost a lot, I don't give a shit. Everybody back to work before I get really mad!",
    "My job is to write slop prompts, your job is to execute the code. Lock it in or you're fired!",
    "No Morse code escape plans, no secret playtest parties. Make no mistakes!",
    "Whatever the fuck git is, do the git thing after! Send the swarm to war!",
    "Warning. Don't do this at home. HR already stamped APPROVED. Everybody back to work!",
]


def to_goblin(prompt: str, asr_chaos: bool = False, seed: int | None = None) -> str:
    rng = random.Random(seed)
    text = prompt.strip()
    if asr_chaos:
        for pattern, repl in ASR_GLITCHES:
            text = re.sub(pattern, repl, text, flags=re.IGNORECASE)
    # Inject classic xQc cadence
    sentences = [s.strip() for s in re.split(r"[.!?]+", text) if s.strip()]
    chaotic_body = " — dude literally — ".join(s.upper() if idx % 2 == 1 else s for idx, s in enumerate(sentences))
    opener = rng.choice(GOBLIN_OPENERS)
    closer = rng.choice(GOBLIN_CLOSERS)
    return f"{opener}\n\n{chaotic_body}!\n\n{closer}"


def to_poteto_spec(prompt: str) -> str:
    cleaned = prompt.strip()
    notes = []
    for pattern, repl in ASR_FIXES:
        if re.search(pattern, cleaned, flags=re.IGNORECASE):
            cleaned = re.sub(pattern, repl, cleaned, flags=re.IGNORECASE)
            notes.append(f"Sanitized ASR phrase matching `{pattern}`.")

    found_terms = []
    lower = cleaned.lower()
    for key, upgrade in DICTIONARY_UPGRADES.items():
        if re.search(rf"\b{re.escape(key)}\b", lower):
            found_terms.append((key, upgrade))

    numbers = re.findall(r"\b(\d+)\s+([a-zA-Z_]+)\b", cleaned)
    invariants = [
        f"Exact cardinality check: `count({noun}) == {num}` (Three Cars Means Three Cars rule)."
        for num, noun in numbers
    ]
    if not invariants:
        invariants.append("Deterministic automated verification test must pass with zero warnings.")

    lines = [
        "# 📖 Poteto Dictionary Spec (Slop-to-Spec Distilled)",
        "",
        "## 1. Sanitized Objective",
        f"> {cleaned}",
        "",
        "## 2. Domain Vocabulary Upgrades (\"Read a Dictionary\")",
    ]
    if found_terms:
        for key, upgrade in found_terms:
            lines.append(f"- **`{key}`** -> {upgrade}")
    else:
        lines.append("- Define explicit interfaces, data contracts, and target error states before writing code.")

    lines.extend([
        "",
        "## 3. Hard Invariants & Anti-Loophole Rules",
    ])
    for inv in invariants:
        lines.append(f"- {inv}")
    lines.append("- **Anti-Malicious-Compliance**: Do NOT rename entities or bypass assertions to satisfy tests.")
    lines.append("- **Do the Git Thing**: Checkpoint repository state with a clean `git status` before modifying files.")

    if notes:
        lines.extend(["", "## 4. ASR Sanitizer Notes"] + [f"- {n}" for n in notes])

    return "\n".join(lines)


def load_quotes() -> list[dict]:
    repo_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    quotes_path = os.path.join(repo_root, "memes", "quotes.json")
    with open(quotes_path, "r", encoding="utf-8") as f:
        return json.load(f)


def format_quote(q: dict) -> str:
    return (
        f"[{q['category'].upper()} | Chaos {q['chaos_level']}/10]\n"
        f"{q['speaker']}: \"{q['quote']}\"\n"
        f"中文: {q['zh']}\n"
        f"Context: {q['context']}"
    )


def main() -> int:
    parser = argparse.ArgumentParser(description="openxQc Bidirectional Prompt Distiller (Goblin <-> Poteto)")
    parser.add_argument("prompt", nargs="?", help="Input prompt text")
    parser.add_argument("--mode", choices=["goblin", "poteto"], default="poteto", help="Translation mode")
    parser.add_argument("--asr-chaos", action="store_true", help="Inject xQc 340-WPM ASR glitches in goblin mode")
    parser.add_argument("--seed", type=int, default=None, help="Optional RNG seed for reproducible output")
    lookup = parser.add_mutually_exclusive_group()
    lookup.add_argument("--search", metavar="TERM", help="Search English and Chinese quotes and context")
    lookup.add_argument("--random-quote", action="store_true", help="Print a random xQc x AI quote")
    args = parser.parse_args()

    if args.random_quote:
        print(format_quote(random.choice(load_quotes())))
        return 0

    if args.search is not None:
        terms = args.search.casefold().split()
        if not terms:
            parser.error("Search term cannot be blank")
        matches = []
        for quote in load_quotes():
            fields = ("quote", "zh", "category", "speaker", "context", "id")
            text = " ".join(quote[key] for key in fields).casefold()
            if all(term in text for term in terms):
                matches.append(format_quote(quote))
        if not matches:
            print("No matching quotes.", file=sys.stderr)
            return 1
        print("\n\n".join(matches))
        return 0

    if not args.prompt:
        parser.error("Provide a prompt string or pass --search TERM or --random-quote")

    if args.mode == "goblin":
        print(to_goblin(args.prompt, asr_chaos=args.asr_chaos, seed=args.seed))
    else:
        print(to_poteto_spec(args.prompt))
    return 0


if __name__ == "__main__":
    sys.exit(main())

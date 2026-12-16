#!/usr/bin/env python3
"""
sweatshop_simulator.py — openxQc 52-Agent Digital Sweatshop Simulator (RGB Neon Edition)

Simulates xQc's legendary Dec 2026 Vibe Coding livestreams right in your terminal
with full RGB neon rainbow ANSI colors!
"""

import argparse
import os
import random
import sys
import time

# Enable ANSI escape sequences on Windows terminals
if os.name == "nt":
    os.system("")

RESET = "\033[0m"
BOLD = "\033[1m"
PINK = "\033[95m"
RED = "\033[91m"
YELLOW = "\033[93m"
GREEN = "\033[92m"
CYAN = "\033[96m"
BLUE = "\033[94m"
RAINBOW = [RED, YELLOW, GREEN, CYAN, BLUE, PINK]


def c(text: str, color: str, enabled: bool) -> str:
    return f"{color}{text}{RESET}" if enabled else text


def rainbow_line(text: str, enabled: bool) -> str:
    if not enabled:
        return text
    return "".join(f"{RAINBOW[i % len(RAINBOW)]}{ch}" for i, ch in enumerate(text)) + RESET


EVENTS = [
    (
        "🚨 CONTAINMENT BREACH",
        RED,
        "AGENT-47 (Claude Fable 5.2) emitted Morse code: '.... --- .-- / -.. --- / .. / . ... -.-. .- .--. .'",
        {"cost": 420.0, "temp": 4, "cars": 0, "morale": -20},
    ),
    (
        "🚗 THREE CARS INCIDENT",
        YELLOW,
        "Vehicle Swarm misunderstood '3 cars' and spawned 17 overlapping sports cars in the garage!",
        {"cost": 610.5, "temp": 7, "cars": 17, "morale": -5},
    ),
    (
        "🎙️ ASR ROOT-2 DISASTER",
        CYAN,
        "Voice-to-Text transcribed 'I was rude to you' as 'I was root 2'. Math Swarm started computing √2!",
        {"cost": 185.0, "temp": 2, "cars": 0, "morale": 5},
    ),
    (
        "👑 LIVE HR REORG (0.73s SPEEDRUN)",
        PINK,
        "xQc FIRED Claude Fable 5.2 and promoted GPT-6.3 Astra to Boss! Astra immediately cut xQc off mid-sentence.",
        {"cost": 890.0, "temp": 5, "cars": 4, "morale": -10},
    ),
    (
        "🤸 $12 DIY MOCAP SUIT",
        GREEN,
        "xQc put on a $12 black mocap suit with green dots and somersaulted across his rug to prompt animations!",
        {"cost": 310.0, "temp": 1, "cars": 0, "morale": 15},
    ),
    (
        "📖 SILICON VALLEY INTERVENTION",
        BLUE,
        "@poteto hopped on Discord: 'Learn more words. Read a dictionary.' Prompt precision +25%!",
        {"cost": 120.0, "temp": -4, "cars": -2, "morale": 20},
    ),
    (
        "⚡ THE TIBO RESET",
        CYAN,
        "Rate limit hit! OpenAI Codex lead Tibo noticed the stream — token quota magically topped back up!",
        {"cost": 740.0, "temp": 3, "cars": 6, "morale": 18},
    ),
    (
        "🐕 THE V12 GOES WOOF",
        YELLOW,
        "Engine sound #9 barked like a dog. xQc kept the bark and ordered the swarm to make the car look like a dog!",
        {"cost": 265.0, "temp": 2, "cars": 3, "morale": 6},
    ),
    (
        "🛸 @DoWCTO CROSSOVER",
        PINK,
        "U.S. Department of War CTO X account just quoted xQc's 'SWARM!' clip to promote autonomous drones!",
        {"cost": 550.0, "temp": 4, "cars": 5, "morale": 12},
    ),
    (
        "💾 NO-GIT PANIC",
        RED,
        "Chat screamed 'USE GIT!' xQc roared: 'Whatever the fuck git is, do the git thing!' (0 commits created)",
        {"cost": 195.0, "temp": 3, "cars": 2, "morale": -4},
    ),
]


def run_simulation(project: str, agents: int, ticks: int, fast: bool, seed: int | None, color: bool) -> None:
    rng = random.Random(seed)
    cost = 0.0
    temp = 62
    cars = 3
    morale = 80
    boss = "Claude Fable 5.2"

    bar = rainbow_line("=" * 74, color)
    print(bar)
    print(c(f"⚡ OPENxQc RGB DIGITAL SWEATSHOP SIMULATOR // PROJECT: {project.upper()}", BOLD + PINK, color))
    print(c(f"   Active Swarm: {agents} Agents | Boss: {boss} | Git Commits: 0 (YOLO)", CYAN, color))
    print(c('   CEO Directive: "I\'m the spellcaster and you\'re the book. Make no mistakes!"', YELLOW, color))
    print(bar)

    for tick in range(1, ticks + 1):
        title, col, desc, delta = rng.choice(EVENTS)
        cost += delta["cost"] * (agents / 25.0)
        temp = max(48, min(105, temp + delta["temp"]))
        cars = max(3, cars + delta["cars"])
        morale = max(0, min(100, morale + delta["morale"]))
        if "LIVE HR REORG" in title:
            boss = "GPT-6.3 Astra" if "Claude" in boss else "Claude Fable 5.2 (Rehired in 0.73s)"

        print(f"\n{c(f'[TICK {tick:02d}/{ticks:02d}] {title}', BOLD + col, color)}")
        print(f"  > {desc}")
        stats = (
            f"  📊 Burned: {c(f'${cost:,.2f}', GREEN, color)} | "
            f"PC Temp: {c(f'{temp}°C', RED if temp >= 85 else YELLOW, color)} | "
            f"Garage: {c(f'{cars}/3 cars', PINK if cars > 10 else CYAN, color)} | "
            f"AI Morale: {c(f'{morale}%', BLUE, color)} | Boss: {c(boss, BOLD + CYAN, color)}"
        )
        print(stats)

        if temp >= 102:
            print(c("  🔥 WARNING: $10,000 PC THERMAL THROTTLING! xQc: 'START MASS-SWARMING!'", BOLD + RED, color))

        if not fast:
            time.sleep(0.45)

    print("\n" + bar)
    print(c("🏁 STREAM SUMMARY // PLAYTEST VERDICT", BOLD + GREEN, color))
    print(f"   Total Token Burn : {c(f'${cost:,.2f}', BOLD + YELLOW, color)}")
    print(f"   Cars in 3-Car Bay: {c(str(cars), BOLD + PINK, color)} (Requested: 3)")
    print(f"   Final Boss Model : {c(boss, BOLD + CYAN, color)}")
    print(f"   Git Commits Made : {c('0', BOLD + RED, color)}")
    if cars > 20 or cost > 4000:
        verdict = c('xQc: "Delete it. It\'s basically a virus. Never interrupt Mozart."', BOLD + RED, color)
    else:
        verdict = c('xQc: "Actually mega cooking! Lock it in!"', BOLD + GREEN, color)
    print(f"   Final Verdict    : {verdict}")
    print(bar)


def main() -> int:
    parser = argparse.ArgumentParser(description="Simulate xQc's 52-Agent Vibe Coding Digital Sweatshop (RGB Neon)")
    parser.add_argument("--project", default="Rot Run (Roblox)", help="Game project name")
    parser.add_argument("--agents", type=int, default=52, help="Number of concurrent AI agents")
    parser.add_argument("--ticks", type=int, default=6, help="Number of stream ticks to simulate")
    parser.add_argument("--fast", action="store_true", help="Disable sleep delays between ticks")
    parser.add_argument("--seed", type=int, default=None, help="Optional RNG seed")
    parser.add_argument("--no-color", action="store_true", help="Disable RGB ANSI neon colors")
    args = parser.parse_args()

    run_simulation(args.project, max(1, args.agents), max(1, args.ticks), args.fast, args.seed, not args.no_color)
    return 0


if __name__ == "__main__":
    sys.exit(main())

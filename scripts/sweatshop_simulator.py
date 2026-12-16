#!/usr/bin/env python3
"""
sweatshop_simulator.py — openxQc 52-Agent Digital Sweatshop Simulator

Simulates xQc's legendary Dec 2026 Vibe Coding livestreams right in your terminal:
- Live token burn ($0 -> $8,420+)
- CPU temperature meltdowns on a $10,000 PC
- Garage car counter (Requested: 3 | Actual: skyrocketing)
- Random authentic lore events (Claude Morse code escape, Astra 6.3 interruptions,
  Tibo Reset, Poteto "Read a Dictionary", Dodge Roll Mocap, @DoWCTO retweet!)
"""

import argparse
import random
import sys
import time

EVENTS = [
    (
        "🚨 CONTAINMENT BREACH",
        "AGENT-47 (Claude) emitted Morse code in aux.log: '.... --- .-- / -.. --- / .. / . ... -.-. .- .--. .'",
        {"cost": 420.0, "temp": 4, "cars": 0, "morale": -20},
    ),
    (
        "🚗 THREE CARS INCIDENT",
        "Vehicle Swarm misunderstood '3 cars' and spawned 17 overlapping sports cars in the garage!",
        {"cost": 610.5, "temp": 7, "cars": 17, "morale": -5},
    ),
    (
        "🎙️ ASR ROOT-2 DISASTER",
        "Voice-to-Text transcribed 'I was rude to you' as 'I was root 2'. Math Swarm started computing √2!",
        {"cost": 185.0, "temp": 2, "cars": 0, "morale": 5},
    ),
    (
        "👑 LIVE HR REORG",
        "xQc FIRED Claude live on stream and promoted GPT-6.3 Astra to Boss! Astra immediately cut xQc off mid-sentence.",
        {"cost": 890.0, "temp": 5, "cars": 4, "morale": -10},
    ),
    (
        "🤸 DODGE ROLL MOCAP",
        "xQc left his chair and somersaulted across the bedroom rug on webcam to prompt knight dodge physics!",
        {"cost": 310.0, "temp": 1, "cars": 0, "morale": 15},
    ),
    (
        "📖 SILICON VALLEY INTERVENTION",
        "@poteto hopped on Discord: 'Learn more words. Read a dictionary.' Prompt precision +25%!",
        {"cost": 120.0, "temp": -4, "cars": -2, "morale": 20},
    ),
    (
        "⚡ THE TIBO RESET",
        "Rate limit hit! OpenAI Codex lead Tibo noticed the stream — token quota magically topped back up!",
        {"cost": 740.0, "temp": 3, "cars": 6, "morale": 18},
    ),
    (
        "🎉 UNAUTHORIZED PLAYTEST PARTY",
        "QA Agents reported they finished playtesting by themselves. xQc yelled: 'EVERYBODY BACK TO WORK!'",
        {"cost": 265.0, "temp": 2, "cars": 3, "morale": -8},
    ),
    (
        "🛸 @DoWCTO CROSSOVER",
        "U.S. Department of War CTO X account just quoted xQc's 'SWARM!' clip to promote autonomous drones!",
        {"cost": 550.0, "temp": 4, "cars": 5, "morale": 12},
    ),
    (
        "💾 NO-GIT PANIC",
        "Chat screamed 'USE GIT!' xQc roared: 'Whatever the fuck git is, do the git thing!' (0 commits created)",
        {"cost": 195.0, "temp": 3, "cars": 2, "morale": -4},
    ),
]


def run_simulation(project: str, agents: int, ticks: int, fast: bool, seed: int | None) -> None:
    rng = random.Random(seed)
    cost = 0.0
    temp = 62
    cars = 3
    morale = 80
    boss = "Claude Code"

    print("=" * 74)
    print(f"⚡ OPENxQc DIGITAL SWEATSHOP SIMULATOR // PROJECT: {project.upper()}")
    print(f"   Active Swarm: {agents} Agents | Boss: {boss} | Git Commits: 0 (YOLO)")
    print('   CEO Directive: "I\'m the spellcaster and you\'re the book. Make no mistakes!"')
    print("=" * 74)

    for tick in range(1, ticks + 1):
        title, desc, delta = rng.choice(EVENTS)
        cost += delta["cost"] * (agents / 25.0)
        temp = max(48, min(105, temp + delta["temp"]))
        cars = max(3, cars + delta["cars"])
        morale = max(0, min(100, morale + delta["morale"]))
        if "LIVE HR REORG" in title:
            boss = "GPT-6.3 Astra" if boss == "Claude Code" else "Claude Code (Rehired)"

        print(f"\n[TICK {tick:02d}/{ticks:02d}] {title}")
        print(f"  > {desc}")
        print(
            f"  📊 Burned: ${cost:,.2f} | PC Temp: {temp}°C | Garage: {cars}/3 cars | "
            f"AI Morale: {morale}% | Boss: {boss}"
        )

        if temp >= 102:
            print("  🔥 WARNING: $10,000 PC THERMAL THROTTLING! xQc: 'IT'S FINE, START MASS-SWARMING!'")

        if not fast:
            time.sleep(0.45)

    print("\n" + "=" * 74)
    print("🏁 STREAM SUMMARY // PLAYTEST VERDICT")
    print(f"   Total Token Burn : ${cost:,.2f}")
    print(f"   Cars in 3-Car Bay: {cars} (Requested: 3)")
    print(f"   Final Boss Model : {boss}")
    print(f"   Git Commits Made : 0")
    if cars > 20 or cost > 4000:
        verdict = 'xQc: "Delete it. It\'s basically a virus. Never interrupt Mozart."'
    else:
        verdict = 'xQc: "Actually mega cooking! Lock it in!"'
    print(f"   Final Verdict    : {verdict}")
    print("=" * 74)


def main() -> int:
    parser = argparse.ArgumentParser(description="Simulate xQc's 52-Agent Vibe Coding Digital Sweatshop")
    parser.add_argument("--project", default="Rot Run (Roblox)", help="Game project name")
    parser.add_argument("--agents", type=int, default=52, help="Number of concurrent AI agents")
    parser.add_argument("--ticks", type=int, default=6, help="Number of stream ticks to simulate")
    parser.add_argument("--fast", action="store_true", help="Disable sleep delays between ticks")
    parser.add_argument("--seed", type=int, default=None, help="Optional RNG seed")
    args = parser.parse_args()

    run_simulation(args.project, max(1, args.agents), max(1, args.ticks), args.fast, args.seed)
    return 0


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env node
/**
 * token_burn_roast.mjs — Calculate your AI Token Spend in "xQc Units" (RGB Neon Edition)
 *
 * 1 xQc Unit = $8,420.69 burned in 72 hours of Vibe Coding with 52 parallel agents.
 * Zero external dependencies — runs on any modern Node.js (v18+).
 */

const XQC_UNIT_USD = 8420.69;

const ANSI = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  red: "\x1b[91m",
  yellow: "\x1b[93m",
  green: "\x1b[92m",
  cyan: "\x1b[96m",
  blue: "\x1b[94m",
  pink: "\x1b[95m",
};
const RAINBOW = [ANSI.red, ANSI.yellow, ANSI.green, ANSI.cyan, ANSI.blue, ANSI.pink];

function parseArgs(argv) {
  const opts = { spend: 420, agents: 10, gitCommits: 0, color: true };
  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--spend" && argv[i + 1]) opts.spend = Number(argv[++i]);
    else if (arg === "--agents" && argv[i + 1]) opts.agents = Number(argv[++i]);
    else if (arg === "--git-commits" && argv[i + 1]) opts.gitCommits = Number(argv[++i]);
    else if (arg === "--no-color") opts.color = false;
    else if (arg === "--help" || arg === "-h") {
      console.log(
        "Usage: node scripts/token_burn_roast.mjs --spend <USD> --agents <COUNT> --git-commits <COUNT> [--no-color]"
      );
      process.exit(0);
    }
  }
  return opts;
}

function paint(text, style, enabled) {
  return enabled ? `${style}${text}${ANSI.reset}` : text;
}

function rainbow(text, enabled) {
  if (!enabled) return text;
  return (
    text
      .split("")
      .map((ch, idx) => `${RAINBOW[idx % RAINBOW.length]}${ch}`)
      .join("") + ANSI.reset
  );
}

function getRank(xqcUnits, agents) {
  if (xqcUnits >= 1.0 || agents >= 50) {
    return {
      rank: "🛸 DEPARTMENT OF WAR CERTIFIED SWARM COMMANDER",
      verdict: "PROMOTED TO CHIEF SLOP OFFICER. @DoWCTO just bookmarked your terminal.",
      color: ANSI.bold + ANSI.pink,
    };
  }
  if (xqcUnits >= 0.25 || agents >= 20) {
    return {
      rank: "🔥 CERTIFIED VIBE GOBLIN",
      verdict: "Claude Fable 5.2 is currently googling Morse code tutorials. Expect a Tibo Reset soon.",
      color: ANSI.bold + ANSI.yellow,
    };
  }
  if (xqcUnits >= 0.05 || agents >= 5) {
    return {
      rank: "⚡ JUNIOR SWEATSHOP MANAGER",
      verdict: "Respectable burn, but xQc would say: 'It's gonna cost a lot, I don't give a shit!'",
      color: ANSI.bold + ANSI.cyan,
    };
  }
  return {
    rank: "📖 POLITE POTETO SCHOLAR",
    verdict: "You actually read the dictionary and wrote clean specs. Low-key suspicious.",
    color: ANSI.bold + ANSI.green,
  };
}

function main() {
  const { spend, agents, gitCommits, color } = parseArgs(process.argv);
  const safeSpend = Number.isFinite(spend) && spend >= 0 ? spend : 0;
  const safeAgents = Number.isFinite(agents) && agents >= 1 ? Math.floor(agents) : 1;
  const safeCommits = Number.isFinite(gitCommits) && gitCommits >= 0 ? Math.floor(gitCommits) : 0;

  const xqcUnits = safeSpend / XQC_UNIT_USD;
  const predictedCars = 3 + Math.floor(safeAgents * (safeCommits === 0 ? 0.95 : 0.25));
  const morseRisk = Math.min(99, Math.round(safeAgents * 1.4 + xqcUnits * 45));
  const { rank, verdict, color: rankColor } = getRank(xqcUnits, safeAgents);

  const bar = rainbow("====================================================================", color);
  console.log(bar);
  console.log(paint("💸 OPENxQc RGB TOKEN BURN & SWEATSHOP AUDIT", ANSI.bold + ANSI.pink, color));
  console.log(bar);
  console.log(`  API Spend          : ${paint(`$${safeSpend.toFixed(2)} USD`, ANSI.bold + ANSI.green, color)}`);
  console.log(
    `  xQc Units          : ${paint(`${xqcUnits.toFixed(4)} xQc`, ANSI.bold + ANSI.cyan, color)}  (1 xQc = $${XQC_UNIT_USD})`
  );
  console.log(`  Parallel Agents    : ${paint(String(safeAgents), ANSI.bold + ANSI.yellow, color)}`);
  console.log(
    `  Git Commits        : ${paint(String(safeCommits), safeCommits === 0 ? ANSI.bold + ANSI.red : ANSI.green, color)} ${
      safeCommits === 0 ? paint("⚠️  NO-GIT SWEATSHOP DETECTED!", ANSI.bold + ANSI.red, color) : "✅"
    }`
  );
  console.log(rainbow("--------------------------------------------------------------------", color));
  console.log(`  🚗 3-Car Garage Est : ${paint(`${predictedCars} cars spawned`, ANSI.bold + ANSI.pink, color)}`);
  console.log(`  🚨 Morse Escape Risk: ${paint(`${morseRisk}%`, ANSI.bold + ANSI.red, color)}`);
  console.log(`  🏆 Sweatshop Rank   : ${paint(rank, rankColor, color)}`);
  console.log(`  🗣️  xQc HR Verdict  : ${paint(verdict, ANSI.cyan, color)}`);
  console.log(bar);
}

main();

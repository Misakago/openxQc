#!/usr/bin/env node
/**
 * token_burn_roast.mjs — Calculate your AI Token Spend in "xQc Units"
 *
 * 1 xQc Unit = $8,420.69 burned in 72 hours of Vibe Coding with 52 parallel agents.
 * Zero external dependencies — runs on any modern Node.js (v18+).
 *
 * Usage:
 *   node scripts/token_burn_roast.mjs --spend 250 --agents 12 --git-commits 0
 */

const XQC_UNIT_USD = 8420.69;

function parseArgs(argv) {
  const opts = { spend: 420, agents: 10, gitCommits: 0 };
  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--spend" && argv[i + 1]) opts.spend = Number(argv[++i]);
    else if (arg === "--agents" && argv[i + 1]) opts.agents = Number(argv[++i]);
    else if (arg === "--git-commits" && argv[i + 1]) opts.gitCommits = Number(argv[++i]);
    else if (arg === "--help" || arg === "-h") {
      console.log(
        "Usage: node scripts/token_burn_roast.mjs --spend <USD> --agents <COUNT> --git-commits <COUNT>"
      );
      process.exit(0);
    }
  }
  return opts;
}

function getRank(xqcUnits, agents) {
  if (xqcUnits >= 1.0 || agents >= 50) {
    return {
      rank: "🛸 DEPARTMENT OF WAR CERTIFIED SWARM COMMANDER",
      verdict: "PROMOTED TO CHIEF SLOP OFFICER. @DoWCTO just bookmarked your terminal.",
    };
  }
  if (xqcUnits >= 0.25 || agents >= 20) {
    return {
      rank: "🔥 CERTIFIED VIBE GOBLIN",
      verdict: "Claude is currently googling Morse code tutorials. Expect a Tibo Reset soon.",
    };
  }
  if (xqcUnits >= 0.05 || agents >= 5) {
    return {
      rank: "⚡ JUNIOR SWEATSHOP MANAGER",
      verdict: "Respectable burn, but xQc would say: 'It's gonna cost a lot, I don't give a shit!'",
    };
  }
  return {
    rank: "📖 POLITE POTETO SCHOLAR",
    verdict: "You actually read the dictionary and wrote clean specs. Low-key suspicious.",
  };
}

function main() {
  const { spend, agents, gitCommits } = parseArgs(process.argv);
  const safeSpend = Number.isFinite(spend) && spend >= 0 ? spend : 0;
  const safeAgents = Number.isFinite(agents) && agents >= 1 ? Math.floor(agents) : 1;
  const safeCommits = Number.isFinite(gitCommits) && gitCommits >= 0 ? Math.floor(gitCommits) : 0;

  const xqcUnits = safeSpend / XQC_UNIT_USD;
  const predictedCars = 3 + Math.floor(safeAgents * (safeCommits === 0 ? 0.95 : 0.25));
  const morseRisk = Math.min(99, Math.round(safeAgents * 1.4 + xqcUnits * 45));
  const { rank, verdict } = getRank(xqcUnits, safeAgents);

  console.log("====================================================================");
  console.log("💸 OPENxQc TOKEN BURN & SWEATSHOP AUDIT");
  console.log("====================================================================");
  console.log(`  API Spend          : $${safeSpend.toFixed(2)} USD`);
  console.log(`  xQc Units          : ${xqcUnits.toFixed(4)} xQc  (1 xQc = $${XQC_UNIT_USD})`);
  console.log(`  Parallel Agents    : ${safeAgents}`);
  console.log(`  Git Commits        : ${safeCommits} ${safeCommits === 0 ? "⚠️  NO-GIT SWEATSHOP DETECTED!" : "✅"}`);
  console.log("--------------------------------------------------------------------");
  console.log(`  🚗 3-Car Garage Est : ${predictedCars} cars spawned`);
  console.log(`  🚨 Morse Escape Risk: ${morseRisk}%`);
  console.log(`  🏆 Sweatshop Rank   : ${rank}`);
  console.log(`  🗣️  xQc HR Verdict  : ${verdict}`);
  console.log("====================================================================");
}

main();

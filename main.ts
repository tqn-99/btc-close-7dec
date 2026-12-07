// Bitcoin Closing Price on 7 December — Tier B entry (make.fun).
//
// One exact BTC/USDT daily-close call for 7 December 2026, plus one
// sentence of concrete reasoning. The number is deliberately pinned to
// a real market level instead of a round number, so the price and the
// reason are the same claim.
//
// Market facts behind the call (verified 7 Dec 2026 ~11:20 WIB):
//   - Binance BTC/USDT was trading near $47,266 (Finnhub, 04:16 UTC),
//     after closing 6 Dec at $47,201.48.
//   - The 5 Dec low was $40,832.87 — the lowest since early 2024 — and
//     the rebound from it ran about 14% once OpenAI and Anthropic said
//     the AI-found encryption flaw was no immediate threat.
//   - The largest short-liquidation cluster sits at $47,015 ($46.9M of
//     shorts), just below the 6 Dec close — a magnet the price keeps
//     returning to instead of breaking away from.
//   - Wednesday brings the Fed decision, which caps upside into the
//     close: no fresh catalyst to push through the cluster.
// The call therefore sits exactly on the cluster: $47,015.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 240;

const PRICE_CALL = "$47,015";

const REASONING =
  "Bitcoin pins its close to the largest short-liquidation cluster, " +
  "with $46.9M of shorts below the $47,201 close, after a 14% rebound " +
  "from Saturday's $40,833 low on AI labs' quantum relief, ahead of " +
  "Wednesday's Fed decision.";

const ENTRY_TEXT = `${PRICE_CALL}. ${REASONING}`;

function checkEntry(text: string): string[] {
  const problems: string[] = [];
  if (text.length === 0 || text.length > MAX_CHARS) {
    problems.push(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    problems.push("entry must not be blank or padded with whitespace");
  }
  if (!text.startsWith(`${PRICE_CALL}. `)) {
    problems.push("entry must open with the single exact price call");
  }
  // Exactly one price call: the call itself appears once, and the text
  // must not contain a range or a second guess.
  const calls = text.split(PRICE_CALL).length - 1;
  if (calls !== 1) {
    problems.push(`expected exactly one price call, found ${calls}`);
  }
  if (text.includes("–") || /\$\d[\d,]*\s*-\s*\$/.test(text)) {
    problems.push("entry must not contain a price range");
  }
  // The reasoning is a single sentence: after the leading price call,
  // the remainder must end with one full stop and contain no sentence
  // break (". " followed by a capital). A plain split on "." would
  // miscount the decimal in "$46.9M", so it is not used here.
  const reasoning = text.slice(`${PRICE_CALL}. `.length);
  if (!reasoning.endsWith(".") || /\. [A-Z]/.test(reasoning)) {
    problems.push("reasoning must be exactly one sentence");
  }
  return problems;
}

function main(): void {
  const problems = checkEntry(ENTRY_TEXT);
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY_TEXT, "utf8");
  console.log(`wrote ${ENTRY_TEXT.length} characters to ${OUTPUT_PATH}`);
}

main();

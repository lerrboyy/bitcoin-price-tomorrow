// Bitcoin Price Tomorrow: One Number, One Reason
// make.fun bounty u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
//
// The entry is one short text: exactly ONE Bitcoin price in USD for the
// Binance BTC/USDT daily close at 00:00 UTC on Sun 7 Dec 2026, plus ONE
// sentence of concrete reasoning. The program writes that text, byte-exact
// with no trailing newline, to /output/entry.txt.
//
// The call: $45,200. Friday's flash crash flushed leveraged longs in the
// week's largest liquidation wave, so dip buyers and short-covering lift the
// price back toward the pre-crash shelf while extreme fear keeps the bounce
// shallow. A modest ~2-3% relief bounce off a ~$44,000 base — a stall, not
// a moon call — which is what a post-flush drift day prints.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const CALL =
  "$45,200 — Friday's flash crash flushed leveraged longs in the week's largest liquidation wave, so dip buyers and short-covering lift the price back toward the pre-crash shelf while extreme fear keeps the bounce shallow.";

const OUT_DIR = "/output";

// Clear only the CONTENTS of the output dir, never the dir itself.
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(`${OUT_DIR}/${name}`, { recursive: true, force: true });
}

// Validate the call against the gate before writing it: the sealed
// scorer requires UTF-8 text of 1-280 characters, not only white space,
// and the brief requires exactly ONE price and ONE sentence of reasoning.
// Failing loudly here beats shipping an invalid entry.
const chars = [...CALL].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
}
const prices = CALL.match(/\$\d[\d,]*/g) ?? [];
if (prices.length !== 1) {
  throw new Error(`entry must contain exactly one price, found ${prices.length}`);
}
if (CALL.trim() !== CALL || CALL.endsWith("\n")) {
  throw new Error("entry must not start/end with white space or a newline");
}

writeFileSync(`${OUT_DIR}/entry.txt`, CALL, "utf8");
console.log(`wrote ${chars} characters to ${OUT_DIR}/entry.txt`);

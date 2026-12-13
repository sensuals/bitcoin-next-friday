// Bitcoin Next Friday: One Number, One Reason — make.fun entry.
//
// The program writes exactly one line to /output/entry.txt: one exact
// Bitcoin dollar price for Friday 18 Dec 2026 and the one dated reason
// that moves it there. No range, no direction-only call, no slogan.
//
// Spot checked live 13 Dec 2026: BTC about $47,623 (Finnhub/Binance,
// 00:02 UTC), after nine straight weekly losses and $238.3m of US spot
// ETF outflows on Thursday and Friday. The week's dated catalyst is
// Tuesday 15 Dec November PPI at 13:30 UTC, consensus -0.2% m/m after
// +0.3%: a soft print after the Fed hike forces crowded shorts to cover
// through the $49,123 resistance shelf. $49,680 is the exact Friday
// close that squeeze reaches; a close back below $46,492, the weekly
// streak line, proves the call wrong. The first draft used $49,850;
// the live field's titles on 13 Dec already carried that exact number
// eight times, mostly on expiry-pin reasoning, while only one title
// named PPI, so the number moved to the unclaimed $49,680 and kept
// the dated catalyst as the one reason.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "BTC closes Friday 18 Dec at $49,680 on Coinbase as Tuesday's -0.2% PPI at 13:30 UTC forces shorts through $49,123; wrong below $46,492.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space. Fail loudly instead of writing an entry the
// gate would refuse.
if (ENTRY.length < 1 || ENTRY.length > 160 || !ENTRY.trim()) {
  throw new Error(`invalid entry: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

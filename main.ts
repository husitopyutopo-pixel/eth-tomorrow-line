// A short ETH forecast for tomorrow: one price call, one thesis,
// and one checkable invalidation level, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "ETH squeezes higher tomorrow, toward $1,470. The flush cleared leveraged longs and left fresh shorts pressing into thin weekend books, so the marginal flow is covering, not new buying: a break above $1,380 trips clustered stops and pulls momentum buyers in behind it. The move needs no new catalyst, only BTC holding its lows while weekend liquidity stays thin. Wrong if ETH closes below $1,240 on heavy spot selling — that would mean real sellers, not trapped shorts, are driving.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

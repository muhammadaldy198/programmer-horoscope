import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// A tiny horoscope with an invoice-shaped sting.
const line = "Scorpio: someone from your past returns this week — the contractor who wrote your payment retry loop, now charging $400 an hour to explain it.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);

// Turn $25 Into More in 7 Days: One Line — writes one money plan to
// /output/entry.txt. The gate accepts UTF-8 text of 1 to 240 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The plan spends the whole $25 once, on a car-wash kit, then sells a
// service with no inventory and no fees: two driveway washes a day at
// $20 each for seven days. The arithmetic is stated in the line itself
// so a reader can check the target before they start.
const PLAN =
  "Spend $25 on car-wash supplies (bucket, soap, microfiber, wax), wash neighbours' cars in their driveways at $20 each, 2 a day for 7 days: $280 gross, supplies already paid, ≈$255 profit.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLAN, "utf8");
console.log(`wrote ${PLAN.length} chars`);

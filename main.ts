import { mkdirSync, writeFileSync } from "node:fs";

// The bio: a robot vacuum's own dating-app line. The joke is built for
// this machine alone — the dock is its home, the sock it ate is the
// mystery it can never explain, and "unplug me mid-date" is the one
// breakup only a vacuum can suffer.
const BIO =
  "Looking for someone who won't unplug me mid-date. I bring my own suction, my own drama, and one sock I can never explain.";

// The gate allows 1-160 characters; fail loudly instead of shipping an
// entry the scorer would throw out.
if ([...BIO].length < 1 || [...BIO].length > 159) {
  throw new Error(`bio is ${[...BIO].length} characters, must be 1-159`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BIO, "utf8");

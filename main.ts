// One line, deadpan: the router finally confesses.
// The joke needs a specific nightly time, a motive only a router
// that survived movie night would have, and one absurd device too many.
import { mkdirSync, writeFileSync } from "node:fs";

const confession =
  "Confession: I fake my death at 11:47 nightly because even I need a break " +
  "from streaming your movie in 4K to a phone, a TV, and a fridge that's somehow still buffering.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", confession + "\n", "utf8");

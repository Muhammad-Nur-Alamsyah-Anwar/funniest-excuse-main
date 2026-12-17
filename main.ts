import { mkdirSync, writeFileSync } from 'node:fs';

const excuse =
  "Sorry I'm late: my alarm rang, my blanket filed a motion to dismiss, and the judge agreed.";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', excuse, 'utf8');

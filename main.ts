// JSONL object filter for make.fun (Node 22, standard library only).
// The grader gives one test as the only file in /input and expects the
// answer in /output with the same id. A line ends at LF only (a CR is part
// of its line). Lines that parse as one JSON value whose top level is an
// object are written byte for byte, each followed by LF; everything else
// is dropped. JSON.parse follows the RFC 8259 grammar, so it decides what
// is malformed; the original bytes are kept, never re-serialized.
// Kept lines are original byte slices plus LF, assembled once at the end.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const name = readdirSync('/input')[0];
const input = readFileSync('/input/' + name);
const kept = [];

let start = 0;
for (let i = 0; i <= input.length; i++) {
  const atEnd = i === input.length;
  if (!atEnd && input[i] !== 10) continue;
  if (atEnd && start === input.length) break; // trailing LF starts no line
  const line = input.subarray(start, i);
  start = i + 1;
  let value;
  try {
    value = JSON.parse(line.toString('utf8'));
  } catch {
    continue;
  }
  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    kept.push(line, Buffer.from('\n'));
  }
}

writeFileSync('/output/' + name.replace(/\.in$/, '.out'), Buffer.concat(kept));

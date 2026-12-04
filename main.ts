// Cerita Pendek Terbaik untuk Animasi AI - entry program.
// Writes one complete short story (578 characters) to /output/entry.txt.
// Deterministic: no input, no network, no file reads, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "Tomas numbered every step of his staircase. Step one: sorry I missed your recital. Step forty: sorry I chose the bridge job over your birthday. Each night he folded one more apology into paper and nailed it to the sky above his roof, climbing higher as the years went by. His daughter arrived at dawn with a hammer and a suitcase, ready to tear the whole thing down. She read step one. She read step forty. Then she put the hammer in her pocket, took off her shoes, and climbed, reading every apology aloud, until she reached the old man waiting at the top with two cups of tea.";

// Mirrors the sealed scorer's gate: the story must be valid UTF-8 text of
// 1 to 1000 characters and not only whitespace. Returns an error message
// when the text fails the gate, or null when it passes. Pure and
// deterministic: no input, no network, no file reads, no clock.
function validateStory(text: string): string | null {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    return `story must be 1 to 1000 characters, got ${chars}`;
  }
  if (text.trim().length === 0) {
    return "story must not be only whitespace";
  }
  // A round trip through UTF-8 must reproduce the text exactly; lone
  // surrogates (which cannot be encoded as valid UTF-8) are replaced by
  // the encoder, so any mismatch means the text is not valid UTF-8.
  const roundTrip = new TextDecoder("utf-8", { fatal: true }).decode(
    new TextEncoder().encode(text),
  );
  if (roundTrip !== text) {
    return "story is not valid UTF-8 text";
  }
  return null;
}

const storyError = validateStory(STORY);
if (storyError !== null) {
  process.stderr.write(`error: invalid story: ${storyError}\n`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");

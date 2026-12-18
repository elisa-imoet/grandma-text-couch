// Fresh replacement, approved 2026-12-18. New scene: grandma has
// discovered voice notes, and the evidence is in the chat history.
// The count of failed attempts is the joke, told in her own voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "Your cousin taught me voice notes. This is my ninth. The first eight were just me asking if it was recording.";

// Gate guard: one line, at most 120 characters.
if (message.length > 120 || message.includes("\n")) {
  throw new Error(`message is ${message.length} chars, outside the gate`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), message + "\n", "utf8");
console.log(message);

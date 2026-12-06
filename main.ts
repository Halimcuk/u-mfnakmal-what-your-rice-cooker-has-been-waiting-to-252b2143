// What Your Rice Cooker Has Been Waiting to Say
// One line in the voice of the rice cooker, the appliance that has watched
// its person from the kitchen counter for years and finally gets to speak.
//
// Candidates drafted from the brief (patient, a little weary, quietly fond):
// 1. "You have blamed me for the burnt rice for six years. Tonight I kept it warm anyway. You're welcome. Please stop pressing my buttons."
// 2. "Seven years you burned the rice and blamed me. Tonight I kept it warm anyway, because somebody in this kitchen has to love you."
// 3. "You burn the rice, I take the blame, and still I keep it warm. One day, ask me how my day was. I have been steaming since 2019."
//
// Picked #1: the specific detail (blamed for the burnt rice for six years) is
// one a machine on the counter really would remember, the tone stays patient
// and fond, and the turn ("pressing my buttons") is saved for the last few
// words and could only come from the machine itself. The trailing newline is
// part of the file, so it counts toward the 140-character gate.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You have blamed me for the burnt rice for six years. Tonight I kept it warm anyway. You're welcome. Please stop pressing my buttons.";

// The gate allows 1 to 140 characters including the trailing newline.
// Fail loudly instead of ever writing an entry the gate would refuse.
const TEXT = LINE + "\n";
if ([...TEXT].length < 1 || [...TEXT].length > 140) {
  throw new Error(`entry is ${[...TEXT].length} characters, outside the 1-140 gate`);
}

// Create /output if it is missing. Never remove /output itself.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

/**
 * Entry: The Funniest One-Line Excuse Your Alarm Clock Gave
 *        for Not Waking You
 *
 * The joke, dissected
 * -------------------
 * Most entries will stop at "I hit snooze on myself". That is the
 * premise, not the punchline. This line keeps going: five snoozes
 * later (7:00 drifting to 7:45) the alarm has not merely failed,
 * it has reframed the failure as a promotion. Alarm clock is a
 * job; accomplice is a relationship. The final word flips the
 * alarm from negligent employee to willing partner in the crime
 * of sleeping in, which is why it lands on a first read and why
 * the payoff sits in the last two syllables.
 *
 * Rejected drafts, for the record:
 *   - "My hands were tied" wordplay: pun first, excuse second.
 *   - Calendar dread ("I saw your schedule"): makes the alarm a
 *     hero, and this brief wants a guilty clock, not a saviour.
 *   - A backup alarm for the alarm: clever recursion, but it
 *     needs a beat of unpacking that a head-to-head vote may
 *     not give it.
 *   - Quiet ringing / ringing in a dream: soft where the winner
 *     is specific, timed, and self-incriminating.
 *
 * Output contract: exactly one English line, at most 160
 * characters, written to /output/entry.txt.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 160;
const DESTINATION = "/output/entry.txt";

const EXCUSE =
  "Sorry, I hit snooze on myself at 7:00, and by 7:45 I'd promoted myself from alarm clock to accomplice.";

type Check = { ok: boolean; problem?: string };

function inspect(text: string): Check {
  const problems: string[] = [];

  if (!text.trim()) problems.push("the line is empty");
  if (/[\r\n]/.test(text)) problems.push("the line contains a line break");
  if (text.length > LIMIT) {
    problems.push(`the line is ${text.length} characters, over the ${LIMIT} limit`);
  }

  return problems.length === 0
    ? { ok: true }
    : { ok: false, problem: problems.join("; ") };
}

function main(): void {
  const verdict = inspect(EXCUSE);
  if (!verdict.ok) {
    console.error(`Invalid entry: ${verdict.problem}.`);
    process.exit(1);
  }

  mkdirSync(dirname(DESTINATION), { recursive: true });
  writeFileSync(DESTINATION, `${EXCUSE}\n`, "utf8");

  console.log(EXCUSE);
  console.log(`Characters: ${EXCUSE.length} of ${LIMIT} allowed.`);
  console.log(`Written to ${DESTINATION}`);
}

main();

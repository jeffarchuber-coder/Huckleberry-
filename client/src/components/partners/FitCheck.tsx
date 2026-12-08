/**
 * A four-question fit check. Honest outcome: tells a brand plainly whether
 * our standards will work for them before they spend time applying.
 */
import { useState } from "react";
import { Check, X } from "lucide-react";
import { track } from "@vercel/analytics";

const questions = [
  { q: "Is your product used by older adults or their caregivers to stay safe or independent at home?", good: true },
  { q: "Will you publish your full pricing, fees, and cancellation or return terms?", good: true },
  { q: "Do you need guaranteed positive coverage or a guaranteed ranking position?", good: false },
  { q: "Does your marketing rely on countdown timers, scare tactics, or \"limited time\" pressure?", good: false },
];

export function FitCheck() {
  const [answers, setAnswers] = useState<(boolean | null)[]>(questions.map(() => null));
  const done = answers.every((a) => a !== null);
  const misses = questions.filter((q, i) => answers[i] !== null && answers[i] !== q.good).length;

  function set(i: number, v: boolean) {
    const next = [...answers];
    next[i] = v;
    setAnswers(next);
    if (next.every((a) => a !== null)) track("partner_fitcheck_complete", { misses: questions.filter((q, j) => next[j] !== q.good).length });
  }

  return (
    <div className="p-fit">
      <ol>
        {questions.map((item, i) => (
          <li key={item.q}>
            <p>{item.q}</p>
            <div role="group" aria-label={`Answer question ${i + 1}`}>
              <button type="button" aria-pressed={answers[i] === true} onClick={() => set(i, true)}>Yes</button>
              <button type="button" aria-pressed={answers[i] === false} onClick={() => set(i, false)}>No</button>
            </div>
          </li>
        ))}
      </ol>
      <div className={`p-fit-result ${done ? (misses === 0 ? "is-good" : "is-warn") : ""}`} aria-live="polite">
        {!done && <p>Answer all four to see if we're a fit.</p>}
        {done && misses === 0 && (
          <>
            <Check aria-hidden="true" />
            <div>
              <strong>Strong fit.</strong>
              <p>Your product and approach match our standards. The application takes about four minutes.</p>
              <a className="button" href="/partners/apply">Apply to partner</a>
            </div>
          </>
        )}
        {done && misses > 0 && (
          <>
            <X aria-hidden="true" />
            <div>
              <strong>Probably not a fit today.</strong>
              <p>
                We'd rather tell you now than waste your time. Our readers trust us because we don't sell
                rankings or use pressure tactics. If that changes on your side, we'd like to hear from you.
              </p>
              <a className="text-link" href="/how-we-review">Read our standards →</a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

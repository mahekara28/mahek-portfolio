"use client";

import { useState } from "react";
import { Check, ArrowRight, RotateCcw, ShieldCheck, ShieldAlert, ShieldQuestion } from "lucide-react";

const stages = [
  { status: "Conflict found", action: "Fix wording", symbol: ShieldAlert, icon: ArrowRight },
  { status: "Needs review", action: "Approve revision", symbol: ShieldQuestion, icon: Check },
  { status: "Ready to release", action: "Try again", symbol: ShieldCheck, icon: RotateCcw },
];

// A deliberately local example. No model calls, storage or actual releases.
export function HandoffExample() {
  const [step, setStep] = useState(0);
  const { status, action, symbol: Shield, icon: Action } = stages[step];

  return (
    <section className="guard-example" aria-label="Handoff Guard example" data-step={step}>
      <div className="guard-bar">
        <span>Review example</span>
        <span aria-label={"Revision " + (step ? 2 : 1)}>rev. 0{step ? 2 : 1}</span>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <dl className="guard-lines">
          <div><dt>Source</dt><dd><strong>Keep</strong> the CSV export.</dd></div>
          <div><dt>Handoff</dt><dd><strong key={Number(step > 0)}>{step ? "Keep" : "Remove"}</strong> the CSV export.</dd></div>
        </dl>
        <p key={step} className="guard-status"><Shield size={19} aria-hidden="true" />{status}</p>
      </div>
      <button type="button" onClick={() => setStep((step + 1) % stages.length)}>
        {action} <Action size={15} aria-hidden="true" />
      </button>
    </section>
  );
}

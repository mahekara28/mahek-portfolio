import { GitPullRequestArrow } from "lucide-react";

const stages = [
  { id: "source", label: "Source", origin: "Original request", value: "30 days", note: "The first message sets the retention period. A later message changes it." },
  { id: "review", label: "Review", origin: "User correction", value: "7 days", note: "Review the correction and keep its source with the new instruction." },
  { id: "packet", label: "Packet", origin: "Reviewed handoff", value: "7 days", note: "The next agent receives the rule with its source attached." },
] as const;

export function RelayExample() {
  return (
    <fieldset className="relay-example">
      <legend className="sr-only">Trace the retention rule through a sample Context Relay handoff</legend>
      <div className="relay-bar"><GitPullRequestArrow size={16} aria-hidden="true" /> Sample handoff</div>
      <div className="relay-track">
        {stages.map((stage, index) => (
          <label key={stage.id}>
            <input type="radio" name="relay-stage" value={stage.id} defaultChecked={index === 0} aria-controls={`relay-${stage.id}`} />
            <span>{stage.label}</span>
          </label>
        ))}
      </div>
      {stages.map(stage => (
        <div key={stage.id} id={`relay-${stage.id}`} className="relay-entry">
          <span className="relay-origin">{stage.origin}</span>
          <span className="relay-value">{stage.value}</span>
          <p>{stage.note}</p>
          {stage.id === "packet" && <code className="relay-citation">source · user-correction-7</code>}
        </div>
      ))}
    </fieldset>
  );
}

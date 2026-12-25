import { FileText } from "lucide-react";

/** A miniature illustration of each topic. The post title is the label. */
export function NoteGlyph({ slug }: { slug: string }) {
  let drawing;
  switch (slug) {
    case "agent-reliability-debt":
      drawing = <>
        <path opacity=".38" strokeDasharray="2 3" d="M5 5h38M5 17h38M5 29h38" />
        <path className="md-note-trace" pathLength="1" d="M5 25 17 11l13 9L43 5" />
        {[[5,25],[17,11],[30,20],[43,5]].map(([x,y]) =>
          <circle key={x} cx={x} cy={y} r="2.4" fill="var(--window)" />)}
      </>;
      break;
    case "agent-cloud-workload":
      drawing = <>
        <path opacity=".45" d="m5 22 19 9 19-9M5 16l19 9 19-9" />
        <path className="md-note-trace" pathLength="1" d="M5 10 24 2l19 8-19 9Z" fill="var(--hover)" />
        <path d="M24 19v12M5 10v12m38-12v12" strokeDasharray="1 3" />
      </>;
      break;
    case "agent-latency":
      drawing = <>
        <path opacity=".45" d="M5 5v22M16 6v21m13-21v21M42 6v21" strokeDasharray="2 3" />
        <path className="md-note-trace" pathLength="1" strokeWidth="3.5" d="M5 6h11m1 7h12m-12 7h6m7 7h12" />
      </>;
      break;
    case "context-relay":
      drawing = <>
        <rect x="3" y="5" width="13" height="17" rx="2" />
        <rect x="31" y="12" width="13" height="17" rx="2" />
        <path className="md-note-trace" pathLength="1" d="M8 10h4m-4 4h4m23 3h5m-5 4h5M19 17h9l-4-4m4 4-4 4" />
      </>;
      break;
    case "inference-provider-evaluation":
      drawing = <>
        <path opacity=".5" d="M4 3v27h40" />
        <path className="md-note-trace" pathLength="1" strokeWidth="4" d="M11 24V12m9 12V5m9 19V16m9 8V9" />
      </>;
      break;
    default:
      return <FileText size={20} className="md-note-paper" aria-hidden="true" />;
  }
  return (
    <svg viewBox="0 0 48 34" width="44" height="32" className="md-note-paper" aria-hidden="true"
      fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
      {drawing}
    </svg>
  );
}

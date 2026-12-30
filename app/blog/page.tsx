import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Library } from "lucide-react";
import { NoteGlyph } from "../components/note-glyph";
import { notes, readingTime } from "../lib/writing";

export const metadata: Metadata = { title: "Writing", description: "Notes on agent infrastructure, performance, LLM context and inference evaluation." };

export default function BlogPage() {
  return (
    <main id="main" className="md-paper-view md-writing-view" tabIndex={-1}>
      <header className="md-writing-header">
        <h1>Writing</h1>
        <span><Library aria-hidden="true" size={17} strokeWidth={1.6} /> {notes.length} articles</span>
      </header>
      <Link className="md-trace-feature" href="/blog/agent-latency#reconstruct-the-wait">
        <div>
          <span className="md-trace-label">Agent latency · worked example</span>
          <h2>Where the twelve seconds went.</h2>
          <span className="md-trace-read">Inspect the trace <ArrowRight size={15} aria-hidden="true" /></span>
        </div>
        <div className="md-trace-figure">
          <div className="md-trace-scale" aria-hidden="true"><span>0 s</span><span>12 s</span></div>
          <div className="md-trace-meter" aria-hidden="true"><i /><i /><i /></div>
          <div className="md-trace-key"><span>Model 3 s</span><span>Tools 8 s</span><span>Other 1 s</span></div>
        </div>
      </Link>
      <div className="md-posts" role="list" aria-label="Articles">
        {notes.map(note => (
          <div role="listitem" key={note.slug}>
            <Link className="md-post" href={`/blog/${note.slug}`}
              aria-labelledby={note.slug} aria-describedby={`${note.slug}-topic ${note.slug}-time`}>
              <NoteGlyph slug={note.slug} />
              <span className="md-post-meta" id={`${note.slug}-topic`}>{note.topic}</span>
              <h2 id={note.slug}><span>{note.title}</span></h2>
              <span className="md-post-time" id={`${note.slug}-time`}>{readingTime(note)}</span>
              <span className="md-post-read" aria-hidden="true"><ArrowRight size={19} strokeWidth={1.7} /></span>
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}

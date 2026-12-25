import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NoteGlyph } from "../components/note-glyph";
import { notes, readingTime } from "../lib/writing";

export const metadata: Metadata = { title: "Writing", description: "Notes on agent infrastructure, performance, LLM context and inference evaluation." };

export default function BlogPage() {
  return (
    <main id="main" className="md-paper-view md-writing-view" tabIndex={-1}>
      <p className="md-eyebrow">Technical writing</p>
      <h1>Inside AI agents</h1>
      <p className="md-intro">Where do those extra seconds go? What gets lost between sessions? I follow questions like these through code, diagrams and demos.</p>
      <div className="md-posts">
        {notes.map(note => (
          <Link className="md-post" href={`/blog/${note.slug}`} key={note.slug}>
            <NoteGlyph slug={note.slug} />
            <div className="md-post-content">
              <span className="md-post-meta">{note.topic} · {readingTime(note)}</span>
              <h2><span>{note.title}</span></h2>
              <p className="md-post-description">{note.description}</p>
              <span className="md-post-read">Read article <ArrowRight size={15} aria-hidden="true" /></span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

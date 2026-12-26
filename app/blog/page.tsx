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

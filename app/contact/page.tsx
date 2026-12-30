import type { Metadata } from "next";
import { links } from "../lib/content";
import { PixelFlower } from "../components/pixel-flower";
import { ArrowUpRight } from "lucide-react";
import { CopyButton } from "../components/article-tools";

export const metadata: Metadata = { title: "Say hello", description: "Get in touch with Mahek Ara about DevRel, technical writing and developer tools." };

export default function ContactPage() {
  const email = links.email.slice("mailto:".length);
  return (
    <main id="main" className="md-paper-view md-contact" tabIndex={-1}>
      <a className="md-letter" href={links.email} aria-label="Write Mahek an email">
        <svg viewBox="0 0 240 240" aria-hidden="true" strokeLinejoin="round">
          <path className="md-letter-back" d="M17 110 111 36q9-7 18 0l94 74v108H17Z" />
          <g className="md-letter-sheet">
            <rect x="34" y="62" width="172" height="140" rx="5" fill="#f5f2e3" stroke="#b8bb9e" />
            <path d="M53 125h121m-121 11h108m-108 11h74" fill="none" stroke="#a8af97" strokeWidth="2" />
            <path className="md-letter-prompt" d="m53 85 10 8-10 8m16 0h12" stroke="#586944" strokeWidth="3.5" fill="none" />
            <g transform="translate(148 73) scale(.65)"><PixelFlower /></g>
          </g>
          <path d="M17 110 120 170 223 110v99q0 9-9 9H26q-9 0-9-9Z" fill="#a2b28d" stroke="#748364" />
          <path d="M17 213 111 153q9-6 18 0l94 60q-3 6-9 6H26q-6 0-9-6Z" fill="#c0cda9" stroke="#849473" />
          <path d="m22 211 90-56q8-6 16 0l90 56" fill="none" stroke="#e2e8cd" />
        </svg>
      </a>
      <p className="md-eyebrow">Contact</p>
      <h1>Let’s talk.</h1>
      <p className="md-intro">Working on an AI tool that’s easier to demo than to explain? Send me the repo, the docs, or the step where people get stuck.</p>
      <div className="md-email-row">
        <a className="md-email" href={links.email}>{email}</a>
        <CopyButton label="Copy email address" text={email} />
      </div>
      <nav className="md-contact-links" aria-label="Contact profiles">
        <a href={links.github} target="_blank" rel="noreferrer">GitHub<ArrowUpRight size={15} aria-hidden="true" /></a>
        <a href={links.x} target="_blank" rel="noreferrer">X / Twitter<ArrowUpRight size={15} aria-hidden="true" /></a>
        <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn<ArrowUpRight size={15} aria-hidden="true" /></a>
      </nav>
    </main>
  );
}

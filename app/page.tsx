import Image from "next/image";
import Link from "next/link";
import { Mail, NotebookPen, Terminal } from "lucide-react";
import portrait from "../public/images/mahek-ara.jpg";
import { DeskPanda } from "./components/desk-panda";

export default function HomePage() {
  return (
    <main id="main" className="md-about" tabIndex={-1}>
      <div className="md-profile">
        <div className="md-introduction">
          <p className="md-description"><Terminal size={17} aria-hidden="true" /> Developer Relations</p>
          <h1 className="md-signature">Mahek Ara</h1>
          <div className="md-bio">
            <p>Most of my rabbit holes start with “Can’t I just automate this?”</p>
            <p>I tinker with <em>AI agents</em>, <em>voice AI</em> and <em>devtools</em>, then write the guide I wish I’d found two hours earlier.</p>
            <p>Somehow, I’m still the <em>human API</em> between two AIs.</p>
          </div>
          <div className="md-about-links">
            <Link className="md-primary-link" href="/blog">
              <NotebookPen aria-hidden="true" size={16} />
              <span className="md-roll"><span>My writing</span></span>
            </Link>
            <Link className="md-secondary-link" href="/contact">
              <Mail aria-hidden="true" size={16} />
              <span className="md-roll"><span>Get in touch</span></span>
            </Link>
          </div>
        </div>
        <div className="md-portrait-composition">
          <DeskPanda>
            <Image src={portrait} alt="Mahek Ara smiling with her chin resting on her hand" sizes="(max-width: 640px) 160px, 280px" placeholder="blur" preload />
          </DeskPanda>
        </div>
      </div>
    </main>
  );
}

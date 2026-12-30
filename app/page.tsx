import Image from "next/image";
import Link from "next/link";
import { FolderOpen, Mail, Terminal } from "lucide-react";
import portrait from "../public/images/mahek-ara.jpg";
import { DeskPanda } from "./components/desk-panda";

export default function HomePage() {
  return (
    <main id="main" className="md-about" tabIndex={-1}>
      <div className="md-profile">
        <div className="md-introduction">
          <p className="md-description"><Terminal size={17} aria-hidden="true" /> AI &amp; developer tools</p>
          <h1 className="md-signature">Mahek Ara</h1>
          <div className="md-bio">
            <p>I learn best by taking things apart. Lately I’ve been experimenting with AI agents, tracing the decisions that surprise me.</p>
            <p>I want to keep building developer tools that let people look under the hood and figure things out for themselves.</p>
          </div>
          <div className="md-about-links">
            <Link className="md-primary-link" href="/projects">
              <FolderOpen aria-hidden="true" size={16} />
              <span className="md-roll"><span>My work</span></span>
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

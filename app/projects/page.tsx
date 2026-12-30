import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { ArrowUpRight, CirclePlay } from "lucide-react";
import { projects } from "../lib/content";
import { ProjectCover } from "../components/project-cover";
import { HandoffExample } from "../components/handoff-example";
import { RelayExample } from "../components/relay-example";
import "./projects.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Context Relay, Handoff Guard, Aura for LinkedIn and Build, Buy or Borrow.",
};

const selected = [
  {
    id: "context-relay",
    summary: "A fresh coding session has your files. It rarely knows why you changed them. My CLI carries the decisions you review into the next agent, with a trail back to the original messages.",
    featureHref: "https://mahekara28.github.io/context-relay/",
    featureLabel: "Project website",
    notesHref: "/blog/context-relay",
    notesLabel: "Build notes",
  },
  {
    id: "handoff-guard",
    summary: "“Keep the CSV export” became “remove it.” I built a review step for that kind of drift. Gemini flags a mismatch, Python checks the quoted evidence, and a person signs off on the exact revision.",
    featureHref: "https://mahekara28.github.io/HandoffGuard/",
    featureLabel: "60s demo",
    notesHref: "https://mahekara28.github.io/HandoffGuard/demo/",
    notesLabel: "Walkthrough",
  },
  {
    id: "aura-linkedin",
    summary: "I wanted to change the feel of my LinkedIn feed and still be able to read it. This extension pairs four photographic themes with motion controls and a local studio for trying them on sample profiles.",
    featureHref: "/projects/aura-theme-collection.jpg",
    featureLabel: "View four themes",
    notesHref: "https://github.com/mahekara28/aura-linkedin/blob/0df430a24d1baeec08e091061afce3bc601bae5f/README.md",
    notesLabel: "Setup & controls",
  },
  {
    id: "build-buy-borrow",
    summary: "Should a team train someone, hire, or bring in a contractor? I built a planner that compares all three against the same deadline and budget. Each sample plan shows its costs and the skills still missing.",
    featureHref: "https://github.com/mahekara28/build-buy-borrow/blob/bd642ab465fa10c5487707cde4e46c0ed0495912/PORTFOLIO.md",
    featureLabel: "Case study",
    notesHref: "https://github.com/mahekara28/build-buy-borrow/blob/bd642ab465fa10c5487707cde4e46c0ed0495912/DESIGN-NOTES.md",
    notesLabel: "Design notes",
  },
] as const;

export default function ProjectsPage() {
  return (
    <main id="main" className="md-paper-view md-project-view" tabIndex={-1}>
      <h1>My projects</h1>
      <div className="md-projects">
        {selected.map((item, index) => {
          const project = projects.find(entry => entry.id === item.id)!;
          const { featureHref, featureLabel, notesHref, notesLabel } = item;
          const isGuard = project.id === "handoff-guard";
          const isRelay = project.id === "context-relay";
          return (
            <Fragment key={project.id}>
              {(index === 0 || index === 2) && (
                <h2 className="md-project-group">{index === 0 ? "Tools for agent handoffs" : "Interfaces & decision tools"}</h2>
              )}
              <article className={index < 2 ? "md-project md-project--lead" : "md-project"} id={project.id}>
                <div className="md-project-body">
                  <p className="md-status">{project.status}</p>
                  <h3 className="md-case-title"><a href={featureHref} target="_blank" rel="noreferrer">{project.title}<ArrowUpRight size={18} aria-hidden="true" /></a></h3>
                  <p>{item.summary}</p>
                </div>
                {isRelay ? <RelayExample /> : isGuard ? <HandoffExample /> : <ProjectCover href={featureHref} action={featureLabel}
                  label={project.id === "aura-linkedin" ? "Open full-size previews of all four Aura themes" : `Open ${project.title} ${featureLabel.toLowerCase()}`}>
                  {project.id === "aura-linkedin" ? (
                    <Image src="/projects/aura-theme-collection.jpg" alt="Four sample LinkedIn profiles with pink, cosmic, motorsport and metallic themes." width={1400} height={1040} sizes="(max-width: 700px) 100vw, 420px" />
                  ) : (
                    <Image src="/projects/build-buy-borrow-cover.webp" alt="Build, Buy or Borrow scenario studio, showing a real sample staffing comparison across build, buy, borrow and blend." width={1440} height={900} sizes="(max-width: 700px) 100vw, 420px" />
                  )}
                </ProjectCover>}
                <div className="md-project-resources">
                  <p className="project-stack">{project.stack.join(" · ")}</p>
                  <div className="md-project-links">
                    {isRelay ? (
                      <Link className="md-demo-link project-demo" href="/blog/context-relay#demo">
                        <CirclePlay size={16} aria-hidden="true" /> Handoff demo
                      </Link>
                    ) : (
                      <a href={featureHref} target="_blank" rel="noreferrer" className={isGuard ? "project-demo" : undefined}>
                        {isGuard && <CirclePlay size={17} aria-hidden="true" />}{featureLabel}
                      </a>
                    )}
                    <a href={project.github} target="_blank" rel="noreferrer">Source code</a>
                    {isRelay ? <Link href={notesHref}>{notesLabel}</Link> : <a href={notesHref} target="_blank" rel="noreferrer">{notesLabel}</a>}
                  </div>
                </div>
              </article>
            </Fragment>
          );
        })}
      </div>
    </main>
  );
}

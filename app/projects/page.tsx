import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CirclePlay } from "lucide-react";
import { projects, sourceUrl } from "../lib/content";
import { ProjectCover } from "../components/project-cover";
import { HandoffExample } from "../components/handoff-example";
import "./projects.css";

export const metadata: Metadata = {
  title: "Selected work",
  description: "Explore Context Relay, Handoff Guard, Aura for LinkedIn and Build, Buy or Borrow.",
};

const selected = [
  {
    id: "context-relay",
    summary: "Switch coding agents mid-task without starting over. Review the decisions you want to keep, then pass a handoff with source references to the next agent.",
    featureHref: "https://mahekara28.github.io/context-relay/",
    featureLabel: "Project website",
    notesHref: "/blog/context-relay",
    notesLabel: "Build notes",
  },
  {
    id: "handoff-guard",
    summary: "One word can reverse an instruction. Gemini compares an agent’s handoff with the original request and shows a reviewer exactly what changed before release.",
    featureHref: "https://mahekara28.github.io/HandoffGuard/",
    featureLabel: "60s demo",
    notesHref: "https://mahekara28.github.io/HandoffGuard/demo/",
    notesLabel: "Walkthrough",
  },
  {
    id: "aura-linkedin",
    summary: "Try four photographic themes on sample profiles, then save the look and motion settings for your own LinkedIn feed.",
    featureHref: "/projects/aura-theme-collection.jpg",
    featureLabel: "View four themes",
    notesHref: "https://github.com/mahekara28/aura-linkedin/blob/0df430a24d1baeec08e091061afce3bc601bae5f/README.md",
    notesLabel: "Setup & controls",
  },
  {
    id: "build-buy-borrow",
    summary: "Change a team’s budget, deadline or capacity and see how each staffing option plays out in a sample scenario.",
    featureHref: "https://github.com/mahekara28/build-buy-borrow/blob/bd642ab465fa10c5487707cde4e46c0ed0495912/PORTFOLIO.md",
    featureLabel: "Case study",
    notesHref: "https://github.com/mahekara28/build-buy-borrow/blob/bd642ab465fa10c5487707cde4e46c0ed0495912/DESIGN-NOTES.md",
    notesLabel: "Design notes",
  },
] as const;

export default function ProjectsPage() {
  return (
    <main id="main" className="md-paper-view md-project-view" tabIndex={-1}>
      <h1>Selected projects</h1>
      <div className="md-projects">
        {selected.map((item, index) => {
          const project = projects.find(entry => entry.id === item.id)!;
          const { featureHref, featureLabel, notesHref, notesLabel } = item;
          const isGuard = project.id === "handoff-guard";
          const isRelay = project.id === "context-relay";
          return (
            <article className={index < 2 ? "md-project md-project--lead" : "md-project"} id={project.id} key={project.id}>
              {isGuard ? <HandoffExample /> : <ProjectCover href={featureHref} action={featureLabel}
                label={project.id === "aura-linkedin" ? "Open full-size previews of all four Aura themes" : `Open ${project.title} ${featureLabel.toLowerCase()}`}>
                {isRelay ? <>
                  <picture className="md-project-art--dark">
                    <source media="(max-width: 700px)" srcSet="/projects/context-relay-dark-mobile.svg" />
                    <img src="/projects/context-relay-dark.svg" alt="Context Relay banner: keep the work, change the thread; supported coding agents and an npx command." width={1200} height={480} />
                  </picture>
                  <picture className="md-project-art--light">
                    <source media="(max-width: 700px)" srcSet="/projects/context-relay-light-mobile.svg" />
                    <img src="/projects/context-relay-light.svg" alt="Context Relay banner: keep the work, change the thread; supported coding agents and an npx command." width={1200} height={480} />
                  </picture>
                </> : project.id === "aura-linkedin" ? (
                  <Image src="/projects/aura-theme-collection.jpg" alt="Four sample LinkedIn profiles with pink, cosmic, motorsport and metallic themes." width={1400} height={1040} sizes="(max-width: 700px) 100vw, 420px" />
                ) : (
                  <Image src="/projects/build-buy-borrow-cover.webp" alt="Build, Buy or Borrow scenario studio, showing a real sample staffing comparison across build, buy, borrow and blend." width={1440} height={900} sizes="(max-width: 700px) 100vw, 420px" />
                )}
              </ProjectCover>}
              <div className="md-project-body">
                <p className="md-status"><span className="md-project-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{index < 2 && project.category + " · "}{project.status}</p>
                <h2><a href={featureHref} target="_blank" rel="noreferrer">{project.title}<ArrowUpRight size={18} aria-hidden="true" /></a></h2>
                <p>{item.summary}</p>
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
                <details className="md-project-details">
                  <summary>How it works</summary>
                  <p>{project.approach}</p><p>{project.boundary}</p>
                  <ul>
                    {isRelay && <li><a href={featureHref} target="_blank" rel="noreferrer">{featureLabel}</a></li>}
                    {project.evidence.map((evidence) => <li key={evidence.path}><a href={sourceUrl(project, evidence.path)} target="_blank" rel="noreferrer">{evidence.label}</a></li>)}
                  </ul>
                </details>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import { Localized, Message } from "@/components/i18n/LocaleText";
import styles from "@/components/projects/projects.module.css";
import { projects } from "@/data/projects";
import { socials } from "@/data/socials";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata("Projects", "项目列表");

const githubHref =
  socials.find((item) => item.icon === "github")?.href ?? "https://github.com/wwwwwxyd";

function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="22"
      height="22"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 17 17 7M9 7h8v8"
      />
    </svg>
  );
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="22"
      height="22"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        d="M3 12h18M12 3c2.5 2.8 3.8 5.8 3.8 9s-1.3 6.2-3.8 9c-2.5-2.8-3.8-5.8-3.8-9S9.5 5.8 12 3z"
      />
    </svg>
  );
}

export default function ProjectsPage() {
  return (
    <div className={styles.page} data-projects="">
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>
            <Message pick={(copy) => copy.projects.title} />
          </h1>
          <p className={styles.lead}>
            <Message pick={(copy) => copy.projects.lead} />
          </p>
        </div>
        <a
          className={styles.githubLink}
          href={githubHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <ArrowUpRightIcon className={styles.githubIcon} />
        </a>
      </div>

      <div className={styles.grid}>
        {projects.map((project) => {
          const body = (
            <>
              <div className={styles.cardBody}>
                <h2 className={styles.cardTitle}>
                  <Localized text={project.name} />
                </h2>
                <p className={styles.cardText}>
                  <Localized text={project.description} />
                </p>
              </div>
              {project.href ? <GlobeIcon className={styles.cardIcon} /> : null}
            </>
          );

          if (project.href) {
            return (
              <a
                key={project.name.zh}
                className={styles.card}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {body}
              </a>
            );
          }

          return (
            <article key={project.name.zh} className={styles.card}>
              {body}
            </article>
          );
        })}
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/data";
import type { Project } from "@/lib/data";
import { EventBadge } from "@/components/event-badge";
import { ProjectIllustration } from "@/components/project-illustration";

const isInternal = (url: string) => url.startsWith("/");

export function ProjectCard({ project }: { project: Project }) {
  const visual = project.thumbnail ?? project.icon;

  return (
    <article className="group border border-border rounded-lg overflow-hidden bg-bg hover:border-border/80 transition-colors">
      {/* Project visual */}
      <div className="aspect-[16/10] border-b border-border relative overflow-hidden">
        {project.illustration ? <ProjectIllustration kind={project.illustration} name={project.name} /> : visual ? (
          <Image
            src={visual}
            alt={`${project.name} Projektvorschau`}
            fill
            sizes="(min-width: 768px) 540px, calc(100vw - 48px)"
            quality={100}
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-bg-subtle flex items-center justify-center">
            <div className="w-12 h-12 rounded-lg border border-border bg-bg flex items-center justify-center">
              <span className="text-[18px] font-semibold text-text-muted select-none">
                {project.name.charAt(0)}
              </span>
            </div>
          </div>
        )}
        {!project.illustration && project.overlay && (() => {
          const dark = project.overlay.tone === "dark";
          const primary = dark ? "text-[#F2E6C8]" : "text-[#1A0700]";
          const eyebrowColor = dark ? "text-[#DCAE55]" : "text-[#2A0F00]/75";
          const unitColor = dark ? "text-[#F2E6C8]/55" : "text-[#1A0700]/65";
          const taglineColor = dark ? "text-[#F2E6C8]/55" : "text-[#2A0F00]/60";
          const dotBg = dark ? "bg-[#DCAE55]" : "bg-white";
          const dotShadow = dark
            ? "0 0 8px rgba(220,174,85,0.95), 0 0 18px rgba(220,174,85,0.55)"
            : "0 0 8px rgba(255,255,255,0.95), 0 0 18px rgba(255,240,180,0.7)";
          return (
            <div className={`absolute inset-0 flex flex-col items-center justify-center text-center px-6 select-none pointer-events-none ${primary}`}>
              {project.overlay!.eyebrow && (
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${dotBg}`}
                    style={{ boxShadow: dotShadow }}
                    aria-hidden="true"
                  />
                  <span className={`text-[10px] font-bold uppercase tracking-[0.32em] ${eyebrowColor}`}>
                    {project.overlay!.eyebrow}
                  </span>
                </div>
              )}
              {project.overlay!.stat && (
                <div className="flex items-baseline gap-1.5 leading-none tabular-nums">
                  <span className="text-[56px] sm:text-[72px] font-black tracking-[-0.04em]">
                    {project.overlay!.stat.value}
                  </span>
                  {project.overlay!.stat.unit && (
                    <span className={`text-[30px] sm:text-[36px] font-bold tracking-[-0.04em] ${unitColor}`}>
                      {project.overlay!.stat.unit}
                    </span>
                  )}
                </div>
              )}
              {project.overlay!.wordmark && (
                <div className="mt-4 text-[20px] sm:text-[24px] font-extrabold tracking-[-0.03em]">
                  {project.overlay!.wordmark}
                </div>
              )}
              {project.overlay!.tagline && (
                <div className={`mt-0.5 text-[11px] sm:text-[12px] font-medium ${taglineColor}`}>
                  {project.overlay!.tagline}
                </div>
              )}
            </div>
          );
        })()}
        {project.event && <EventBadge event={project.event} />}
      </div>

      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[11px] font-medium uppercase tracking-wider text-text-muted">
            {project.category}
          </span>
          {project.status && (
            <>
              <span className="text-text-muted/40" aria-hidden="true">·</span>
              <span className={`text-[11px] font-medium ${(project.status === "Paused" || project.status === "Pausiert") ? "text-text-secondary" : "text-accent/80"}`}>
                {project.status}
              </span>
            </>
          )}
        </div>
        <h3 className="text-[16px] font-semibold text-text mb-1.5">
          {project.name}
        </h3>
        <p className="text-[14px] text-text-secondary leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 mt-3">
          {project.url && (
            isInternal(project.url) ? (
              <Link
                href={project.url}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent hover:text-accent-hover transition-colors"
              >
                {project.urlLabel ?? "Öffnen"}
                <span className="text-[11px]">&rarr;</span>
              </Link>
            ) : (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent hover:text-accent-hover transition-colors"
              >
                {project.urlLabel ?? "Öffnen"}
                <span className="text-[11px]">&#x2197;</span>
              </a>
            )
          )}
          {project.appStore && (
            <a
              href={project.appStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent hover:text-accent-hover transition-colors"
            >
              App Store
              <span className="text-[11px]">&#x2197;</span>
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] text-text-muted hover:text-accent transition-colors"
            >
              GitHub
              <span className="text-[11px]">&#x2197;</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 py-24 md:py-32 bg-bg">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14">
          <p className="text-[13px] font-medium tracking-widest uppercase text-accent mb-3">
            Projekte
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text">
            Unsere Projekte
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

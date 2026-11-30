import { ArrowUpRight, Clock, Github } from "lucide-react";
import { projects, projectsData } from "@/data/portfolio";
import { InkButton } from "@/components/ui/InkButton";
import { MangaPanel } from "@/components/ui/MangaPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkewBadge } from "@/components/ui/SkewBadge";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number={projectsData.sectionNumber}
          title={projectsData.sectionTitle}
          subtitle={projectsData.subtitle}
          id="projects-heading"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const hasGithub = Boolean(project.githubUrl?.trim());
            const hasDemo = Boolean(project.demoUrl?.trim());

            return (
              <MangaPanel
                key={project.number}
                interactive
                className="flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Card Header Strip */}
                  <div className="bg-speedlines flex items-center justify-between border-b-2 border-[#111111] bg-[#EFECE4] px-5 py-3.5">
                    <span className="font-mono text-lg font-extrabold tracking-tight text-[#111111]">
                      {project.number}
                    </span>
                    <SkewBadge
                      tone={project.category === "MOBILE" ? "crimson" : "cyan"}
                    >
                      {project.category}
                    </SkewBadge>
                  </div>

                  {/* Project Body */}
                  <div className="p-5 sm:p-6">
                    <h3 className="font-display italic text-3xl leading-none tracking-wide text-[#111111] uppercase">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3A3A3A]">
                      {project.description}
                    </p>

                    {/* Tech Stack Pills */}
                    <ul
                      aria-label={`${project.title} technology stack`}
                      className="mt-5 flex flex-wrap gap-2"
                    >
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="border-2 border-[#111111] bg-[#F6F4EE] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Links Footer */}
                <div className="border-t-2 border-[#111111] bg-white bg-halftone px-5 py-4 sm:px-6 flex flex-wrap items-center gap-3">
                  {hasGithub ? (
                    <InkButton
                      href={project.githubUrl!}
                      external
                      variant="secondary"
                      size="sm"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </InkButton>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex items-center gap-1.5 border-2 border-[#111111]/30 bg-[#EFECE4]/60 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#68665E]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Coming Soon</span>
                    </span>
                  )}

                  {hasDemo ? (
                    <InkButton
                      href={project.demoUrl!}
                      external
                      variant="primary"
                      size="sm"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </InkButton>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex items-center gap-1.5 border-2 border-[#111111]/30 bg-[#EFECE4]/60 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#68665E]"
                    >
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Demo Soon</span>
                    </span>
                  )}
                </div>
              </MangaPanel>
            );
          })}
        </div>
      </div>
    </section>
  );
}

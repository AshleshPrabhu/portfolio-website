import { Link } from "react-router-dom";
import { categories, type Project } from "@/data/projects";
import { ProjectCover } from "@/components/ProjectCover";

interface ProjectCardProps {
    project: Project;
    index: number;
}

const labelOf = (id: string) => categories.find((c) => c.id === id)?.label ?? id;

export function ProjectCard({ project, index }: ProjectCardProps) {
    const { id, title, description, technologies, categories: cats, githubUrl, liveUrl } = project;
    const hasLink = (u?: string) => !!u && u !== "#";

    return (
        <article className="project-card group flex flex-col border border-portfolio-border bg-portfolio-card hover:border-portfolio-accent/70 transition-colors duration-300">
            <Link
                to={`/project/${id}`}
                className="project-card-cover relative block aspect-video overflow-hidden border-b border-portfolio-border"
            >
                <ProjectCover
                    project={project}
                    className="opacity-80 saturate-[0.7] group-hover:opacity-100 group-hover:saturate-100 transition-all duration-500"
                />
                <span className="absolute top-3 left-3 font-mono text-[11px] px-1.5 py-0.5 bg-portfolio-bg/85 text-portfolio-text-primary">
                    {String(index + 1).padStart(2, "0")}
                </span>
            </Link>

            <div className="flex flex-col flex-1 p-5">
                <div className="flex items-baseline justify-between gap-3 mb-2">
                    <h3 className="font-display text-[28px] leading-none text-portfolio-text-primary">
                        <Link to={`/project/${id}`} className="group-hover:text-portfolio-accent-text transition-colors">
                            {title}
                        </Link>
                    </h3>
                    <span className="eyebrow shrink-0">{labelOf(cats[0])}</span>
                </div>

                <p className="text-sm leading-relaxed text-portfolio-text-secondary line-clamp-3 mb-4">
                    {description}
                </p>

                <p className="font-mono text-[11px] leading-5 text-portfolio-text-secondary/80 mb-5">
                    {technologies.join(" · ")}
                </p>

                <div className="mt-auto flex items-center gap-5 pt-4 border-t border-portfolio-border text-sm">
                    <Link
                        to={`/project/${id}`}
                        className="text-portfolio-text-primary hover:text-portfolio-accent-text transition-colors"
                    >
                        Details →
                    </Link>
                    {hasLink(githubUrl) && (
                        <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-portfolio-text-secondary hover:text-portfolio-accent-text transition-colors"
                        >
                            Code ↗
                        </a>
                    )}
                    {hasLink(liveUrl) && (
                        <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-portfolio-text-secondary hover:text-portfolio-accent-text transition-colors"
                        >
                            Live ↗
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}

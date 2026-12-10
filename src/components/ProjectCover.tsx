import type { Project } from "@/data/projects";

export function ProjectCover({ project, className = "" }: { project: Project; className?: string }) {
    if (project.image) {
        return <img src={project.image} alt={project.title} className={`w-full h-full object-cover ${className}`} />;
    }
    return (
        <div className={`relative w-full h-full overflow-hidden bg-portfolio-sidebar ${className}`}>
            <span
                aria-hidden
                className="absolute -bottom-[0.18em] left-6 font-display italic text-[9rem] lg:text-[11rem] leading-none text-portfolio-accent/80"
            >
                {project.title.charAt(0)}
            </span>
        </div>
    );
}

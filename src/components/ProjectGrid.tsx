import { ProjectCard } from "./ProjectCard";
import { projects } from "@/data/projects";
import type { Tab } from "./ProjectTabs";

export function ProjectGrid({ tab }: { tab: Tab }) {
    const visible = tab === "all" ? projects : projects.filter((p) => p.categories.includes(tab));

    if (visible.length === 0) {
        return <p className="p-10 text-portfolio-text-secondary">Nothing here yet.</p>;
    }

    return (
        <div
            key={tab}
            className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-5 p-6 lg:p-10 animate-in fade-in slide-in-from-bottom-1 duration-300"
        >
            {visible.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
            ))}
        </div>
    );
}

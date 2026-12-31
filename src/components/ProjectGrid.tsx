import { ProjectCard } from "./ProjectCard";
import { projects } from "@/data/projects";
import type { Tab } from "./ProjectTabs";

export function ProjectGrid({ tab, columns = "two" }: { tab: Tab; columns?: "two" | "three" }) {
    const visible = tab === "all" ? projects : projects.filter((p) => p.categories.includes(tab));

    if (visible.length === 0) {
        return <p className="p-10 text-portfolio-text-secondary">Nothing here yet.</p>;
    }

    return (
        <div
            key={tab}
            className={`project-grid ${columns === "three" ? "project-grid-three" : "project-grid-two"}`}
        >
            {visible.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
            ))}
        </div>
    );
}

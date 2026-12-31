import type { Project } from "@/data/projects";

export function ProjectCover({ project, className = "" }: { project: Project; className?: string }) {
    if (project.image) {
        return (
            <div className={`project-image-frame ${className}`}>
                <img
                    src={project.image}
                    alt={project.title}
                    className="project-cover-image"
                    onLoad={(event) => {
                        const image = event.currentTarget;
                        const frame = image.parentElement;
                        if (!frame) return;
                        image.style.setProperty(
                            "--image-overflow",
                            `${Math.max(0, image.getBoundingClientRect().height - frame.clientHeight)}px`,
                        );
                    }}
                />
            </div>
        );
    }
    return (
        <div className={`project-image-frame project-image-placeholder ${className}`}>
            <span
                aria-hidden
                className="project-placeholder-letter font-display"
            >
                {project.title.charAt(0)}
            </span>
        </div>
    );
}

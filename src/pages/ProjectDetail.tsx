import { useParams, useNavigate } from "react-router-dom";
import { projects } from "@/data/projects";
import { ProjectCover } from "@/components/ProjectCover";
import { ProjectGallery } from "@/components/ProjectGallery";

const hasLink = (u?: string) => !!u && u !== "#";

function Section({ title, items }: { title: string; items: string[] }) {
    return (
        <section className="border-t border-portfolio-border pt-5">
            <h2 className="eyebrow mb-4">{title}</h2>
            <ul className="space-y-3">
                {items.map((item, i) => (
                    <li key={i} className="flex gap-3 text-portfolio-text-primary/90 leading-relaxed">
                        <span className="font-mono text-xs text-portfolio-accent-text pt-1.5">{String(i + 1).padStart(2, "0")}</span>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default function ProjectDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const project = projects.find((p) => p.id === id);

    const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate("/"));

    if (!project) {
        return (
            <div className="min-h-screen bg-portfolio-bg text-portfolio-text-primary flex items-center justify-center">
                <div className="text-center px-6">
                    <h1 className="font-display text-4xl mb-4">Project not found</h1>
                    <button onClick={() => navigate("/work")} className="text-portfolio-accent-text hover:underline">
                        ← Back to work
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="project-detail-page">
                    <main>
                        <button
                            onClick={goBack}
                            className="back-link"
                        >
                            ← Back
                        </button>

                        <p className="eyebrow mb-3">{project.duration} · {project.team}</p>
                        <h1 className="font-display project-detail-title">{project.title}</h1>
                        <p className="project-detail-description">
                            {project.longDescription}
                        </p>

                        <div className="project-detail-links">
                            {hasLink(project.liveUrl) && (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-link"
                                >
                                    Live demo ↗
                                </a>
                            )}
                            {hasLink(project.githubUrl) && (
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-link"
                                >
                                    View code ↗
                                </a>
                            )}
                        </div>

                        {(() => {
                            const shots = [project.image, ...(project.images ?? [])].filter(Boolean) as string[];
                            return shots.length > 0 ? (
                                <div className="project-detail-gallery">
                                    <ProjectGallery images={shots} title={project.title} />
                                </div>
                            ) : (
                                <div className="project-detail-gallery aspect-video overflow-hidden">
                                    <ProjectCover project={project} />
                                </div>
                            );
                        })()}

                        <p className="project-detail-technologies">
                            {project.technologies.join(" · ")}
                        </p>

                        <div className="project-detail-sections">
                            <Section title="Features" items={project.features} />
                            <Section title="Challenges" items={project.challenges} />
                            <Section title="Learnings" items={project.learnings} />
                        </div>
                    </main>
        </div>
    );
}

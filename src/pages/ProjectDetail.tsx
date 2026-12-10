import { useParams, useNavigate } from "react-router-dom";
import { PortfolioSidebar } from "@/components/PortfolioSidebar";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { MobileHeader } from "@/components/MobileHeader";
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
                        <span className="font-mono text-xs text-portfolio-accent pt-1.5">{String(i + 1).padStart(2, "0")}</span>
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
                <div className="text-center">
                    <h1 className="font-display text-4xl mb-4">Project not found</h1>
                    <button onClick={() => navigate("/")} className="text-portfolio-accent hover:underline">
                        ← Back to portfolio
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-portfolio-bg text-portfolio-text-primary">
            <MobileHeader />
            <div className="flex">
                <PortfolioSidebar />
                <div className="flex-1 min-w-0 min-h-screen">
                    <PortfolioHeader />
                    <main className="p-6 lg:p-10 max-w-5xl">
                        <button
                            onClick={goBack}
                            className="font-mono text-xs uppercase tracking-[0.14em] text-portfolio-text-secondary hover:text-portfolio-accent transition-colors mb-8"
                        >
                            ← Back
                        </button>

                        <h1 className="font-display text-5xl lg:text-6xl leading-none mb-5">{project.title}</h1>
                        <p className="text-lg leading-relaxed text-portfolio-text-secondary max-w-2xl mb-6">
                            {project.longDescription}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-8 text-sm">
                            {hasLink(project.liveUrl) && (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 bg-portfolio-accent text-portfolio-bg font-medium hover:opacity-90 transition-opacity"
                                >
                                    Live demo ↗
                                </a>
                            )}
                            {hasLink(project.githubUrl) && (
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-portfolio-text-primary hover:text-portfolio-accent transition-colors"
                                >
                                    View code ↗
                                </a>
                            )}
                            <span className="eyebrow">{project.duration}</span>
                            <span className="eyebrow">{project.team}</span>
                        </div>

                        {(() => {
                            const shots = [project.image, ...(project.images ?? [])].filter(Boolean) as string[];
                            return shots.length > 0 ? (
                                <div className="mb-6">
                                    <ProjectGallery images={shots} title={project.title} />
                                </div>
                            ) : (
                                <div className="aspect-video overflow-hidden border border-portfolio-border mb-6">
                                    <ProjectCover project={project} />
                                </div>
                            );
                        })()}

                        <p className="font-mono text-xs leading-6 text-portfolio-text-secondary mb-12">
                            {project.technologies.join(" · ")}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
                            <Section title="Features" items={project.features} />
                            <Section title="Challenges" items={project.challenges} />
                            <Section title="Learnings" items={project.learnings} />
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}

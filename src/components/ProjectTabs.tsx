import { categories, projects, type CategoryId } from "@/data/projects";

export type Tab = "all" | CategoryId;

interface ProjectTabsProps {
    active: Tab;
    onChange: (tab: Tab) => void;
}

export function ProjectTabs({ active, onChange }: ProjectTabsProps) {
    const tabs: { id: Tab; label: string; count: number }[] = [
        { id: "all", label: "All", count: projects.length },
        ...categories.map((c) => ({
            id: c.id as Tab,
            label: c.label,
            count: projects.filter((p) => p.categories.includes(c.id)).length,
        })),
    ];

    return (
        <div
            role="tablist"
            aria-label="Project categories"
            className="flex gap-7 px-6 lg:px-10 overflow-x-auto border-t border-portfolio-border/60 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
            {tabs.map((tab) => {
                const isActive = tab.id === active;
                return (
                    <button
                        key={tab.id}
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => onChange(tab.id)}
                        className={`relative shrink-0 py-3.5 text-sm transition-colors ${
                            isActive
                                ? "text-portfolio-text-primary"
                                : "text-portfolio-text-secondary hover:text-portfolio-text-primary"
                        }`}
                    >
                        {tab.label}
                        <sup className={`ml-1 font-mono text-[10px] ${isActive ? "text-portfolio-accent" : ""}`}>
                            {tab.count}
                        </sup>
                        {isActive && (
                            <span className="absolute left-0 right-0 -bottom-px h-0.5 bg-portfolio-accent" />
                        )}
                    </button>
                );
            })}
        </div>
    );
}

import { PortfolioSidebar } from "@/components/PortfolioSidebar";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { MobileHeader } from "@/components/MobileHeader";

const Experience = () => {
    const experiences = [
        {
            id: 1,
            title: "Backend Developer",
            company: "TEDxNITK",
            location: "NITK",
            duration: "JAN 2025 - present",
            description: "Contributed to backend of game launched by tedx on its event.",
            technologies: ["NextJS", "JavaScript"],
            achievements: [
                "Wrote Backend of the game launched by TEDxNITK",
            ]
        },
        {
            id: 2,
            title: "Full Stack Developer",
            company: "Fotodukaan",
            location: "NITK",
            duration: "Oct 2024 - Feb 2025",
            description: "Built the admin dashboard and booking system for a photography marketplace.",
            technologies: ["Next.js", "Node.js", "JavaScript", "Material UI"],
            achievements: [
                "Built an admin dashboard for 50+ freelancers: real-time booking management, user analytics, revenue tracking and role-based access control",
                "Developed a calendar scheduling system with real-time conflict detection and availability locking, handling 100+ concurrent bookings",
                "Refactored reusable React components for UI consistency and maintainability",
            ]
        },
        {
            id: 3,
            title: "Full Stack Developer",
            company: "Yuva Vaani",
            location: "Mangalore ,karnataka,India",
            duration: "Sep 2024 - Jan 2025",
            description: "Worked on Map feature using react leaflet , and worked on backend",
            technologies: ["NextJS", "JavaScript", "MaterialUI", "React-Leaflet"],
            achievements: [
                "Implemented map feature using react leaflet",
                "Located partner universities and its radio stations in map",
            ]
        },
    ];

    return (
        <div className="min-h-screen bg-portfolio-bg text-portfolio-text-primary">
            <MobileHeader />
            <div className="flex">
                <PortfolioSidebar />
                <div className="flex-1 min-w-0 min-h-screen">
                    <PortfolioHeader />
                    <main className="p-6 lg:p-10 max-w-4xl">
                        <h1 className="font-display text-5xl lg:text-6xl leading-none mb-3">Experience</h1>
                        <p className="text-portfolio-text-secondary mb-12">My professional journey and career milestones</p>

                        <div className="border-l border-portfolio-border ml-1.5">
                            {experiences.map((exp) => (
                                <article key={exp.id} className="relative pl-8 pb-12 last:pb-0">
                                    <span className="absolute -left-[5px] top-2 w-[9px] h-[9px] rounded-full bg-portfolio-bg border border-portfolio-accent" />
                                    <p className="eyebrow mb-2">{exp.duration}</p>
                                    <h2 className="font-display text-3xl leading-tight">{exp.title}</h2>
                                    <p className="text-portfolio-text-secondary mb-4">
                                        <span className="text-portfolio-text-primary">{exp.company}</span> · {exp.location}
                                    </p>
                                    <p className="text-portfolio-text-secondary leading-relaxed mb-4 max-w-2xl">{exp.description}</p>
                                    <ul className="space-y-1.5 mb-4">
                                        {exp.achievements.map((achievement, i) => (
                                            <li key={i} className="flex gap-3 text-portfolio-text-primary/90">
                                                <span className="text-portfolio-accent">→</span>
                                                <span>{achievement}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <p className="font-mono text-[11px] leading-5 text-portfolio-text-secondary/80">
                                        {exp.technologies.join(" · ")}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Experience;

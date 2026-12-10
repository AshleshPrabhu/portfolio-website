import { PortfolioSidebar } from "@/components/PortfolioSidebar";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { MobileHeader } from "@/components/MobileHeader";

const achievements = [
    { rank: "Winner", title: "Chronoforge Hackathon", note: "Built Mind-Vault, an encrypted chat platform.", tag: "Hackathon" },
    { rank: "Track Winner", title: "Build for Billions", note: "Buy India Track.", tag: "Hackathon" },
    { rank: "4th", title: "Google TechSprint", note: "Built ReFind, an AI-powered campus lost & found platform.", tag: "Hackathon" },
    { rank: "Runner Up", title: "codeRED", note: "2nd overall, 1st within NITK.", tag: "CTF" },
    { rank: "Runner Up", title: "Silicon Maze NITK", note: "", tag: "Competition" },
    { rank: "1931", title: "LeetCode Knight", note: "Peak contest rating.", tag: "Competitive programming" },
];

const positions = [
    { role: "Executive Member", org: "IET", note: "Conducted a backend development session for 70+ participants and built the CTF competition website serving 200+ participants." },
    { role: "BlocSoc Lead", org: "Google Developer Group, NITK", note: "Led blockchain community initiatives." },
];

const Achievements = () => (
    <div className="min-h-screen bg-portfolio-bg text-portfolio-text-primary">
        <MobileHeader />
        <div className="flex">
            <PortfolioSidebar />
            <div className="flex-1 min-w-0 min-h-screen">
                <PortfolioHeader />
                <main className="p-6 lg:p-10 max-w-4xl">
                    <h1 className="font-display text-5xl lg:text-6xl leading-none mb-3">Achievements</h1>
                    <p className="text-portfolio-text-secondary mb-12">Hackathons, CTFs and competitive programming</p>

                    <ul className="border-t border-portfolio-border">
                        {achievements.map((a) => (
                            <li
                                key={a.title}
                                className="grid grid-cols-[7.5rem_1fr] sm:grid-cols-[10rem_1fr_auto] gap-x-6 gap-y-1 items-baseline py-6 border-b border-portfolio-border"
                            >
                                <span className="font-display text-3xl leading-none text-portfolio-accent">{a.rank}</span>
                                <div>
                                    <h2 className="text-lg text-portfolio-text-primary">{a.title}</h2>
                                    {a.note && <p className="text-sm text-portfolio-text-secondary mt-1">{a.note}</p>}
                                </div>
                                <span className="eyebrow col-start-2 sm:col-start-3">{a.tag}</span>
                            </li>
                        ))}
                    </ul>

                    <h2 className="eyebrow mt-14 mb-5">Positions of responsibility</h2>
                    <ul className="space-y-6">
                        {positions.map((p) => (
                            <li key={p.org}>
                                <h3 className="font-display text-3xl leading-tight">{p.role}</h3>
                                <p className="text-portfolio-text-secondary">
                                    <span className="text-portfolio-text-primary">{p.org}</span> · {p.note}
                                </p>
                            </li>
                        ))}
                    </ul>
                </main>
            </div>
        </div>
    </div>
);

export default Achievements;

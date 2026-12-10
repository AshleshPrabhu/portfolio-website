import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import myimg from "@/assets/profile.png";

const skillGroups = [
    { label: "Languages", items: ["C++", "C", "Python", "TypeScript", "JavaScript"] },
    { label: "AI / ML", items: ["RAG", "Gemini API", "Vertex AI", "ChromaDB", "FastAPI"] },
    { label: "Web", items: ["Next.js", "React", "Angular", "Node.js", "Express", "HTML/CSS", "WebRTC"] },
    { label: "Data & Cloud", items: ["SQL", "PostgreSQL", "MongoDB", "Prisma", "Firebase", "Vercel"] },
];

const socialLinks = [
    { icon: Github, href: "https://github.com/AshleshPrabhu", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/ashlesh-prabhu", label: "LinkedIn" },
];

const EMAIL = "ashlesh.prabhu5@gmail.com";

export function SidebarContent() {
    return (
        <div className="flex flex-col h-full p-8">
            <div className="mb-10">
                <img
                    src={myimg}
                    alt="Ashlesh Prabhu"
                    className="w-24 h-24 rounded-full object-cover mb-6 ring-1 ring-portfolio-border"
                />
                <h1 className="font-display text-4xl leading-[1.05] text-portfolio-text-primary">
                    Ashlesh<br />Prabhu
                </h1>
                <p className="eyebrow mt-3">CS @ NITK · Full Stack</p>
                <a
                    href="/AshleshPrabhu_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-5 px-4 py-2 text-sm font-medium bg-portfolio-accent text-portfolio-bg hover:opacity-90 transition-opacity"
                >
                    Resume ↗
                </a>
            </div>

            <div className="mb-10">
                <h2 className="eyebrow mb-3">Stack</h2>
                <div className="space-y-4">
                    {skillGroups.map((group) => (
                        <div key={group.label}>
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-portfolio-accent mb-1">{group.label}</p>
                            <ul className="flex flex-wrap gap-x-2 text-sm leading-6 text-portfolio-text-primary/90">
                                {group.items.map((skill, i) => (
                                    <li key={skill}>
                                        {skill}
                                        {i < group.items.length - 1 && <span className="text-portfolio-text-secondary/50 ml-2">/</span>}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mb-10">
                <h2 className="eyebrow mb-3">Contact</h2>
                <ul className="space-y-2.5 text-sm text-portfolio-text-secondary">
                    <li className="flex items-center gap-3">
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <a href={`mailto:${EMAIL}`} className="hover:text-portfolio-accent transition-colors break-all">
                            {EMAIL}
                        </a>
                    </li>
                    <li className="flex items-center gap-3">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>India</span>
                    </li>
                    <li className="flex items-center gap-3 text-portfolio-accent">
                        <span className="relative flex w-2 h-2 shrink-0 ml-[3px] mr-[2px]">
                            <span className="absolute inline-flex w-full h-full rounded-full bg-portfolio-accent opacity-60 animate-ping" />
                            <span className="relative inline-flex w-2 h-2 rounded-full bg-portfolio-accent" />
                        </span>
                        <span>Available for hire</span>
                    </li>
                </ul>
            </div>

            <div className="mt-auto flex items-center justify-between pt-6 border-t border-portfolio-border">
                <div className="flex gap-4">
                    {socialLinks.map((social) => (
                        <a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.label}
                            className="text-portfolio-text-secondary hover:text-portfolio-accent transition-colors"
                        >
                            <social.icon className="w-[18px] h-[18px]" />
                        </a>
                    ))}
                </div>
                <a
                    href={`mailto:${EMAIL}`}
                    className="font-mono text-xs text-portfolio-text-primary hover:text-portfolio-accent transition-colors"
                >
                    Contact me →
                </a>
            </div>
        </div>
    );
}

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { PetalCanvas } from "@/components/PetalCanvas";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
    { label: "Home", to: "/", section: "home" },
    { label: "Work", to: "/work", section: "work" },
    { label: "Experience", to: "/#experience", section: "experience" },
    { label: "Wins", to: "/#wins", section: "wins" },
    { label: "Contact", to: "/#contact", section: "contact" },
];

export function SiteLayout({ children }: { children: ReactNode }) {
    const location = useLocation();
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        if (location.pathname === "/work" || location.pathname.startsWith("/project/")) {
            setActiveSection("work");
            return;
        }
        if (location.pathname !== "/") return;

        if (location.hash) {
            window.requestAnimationFrame(() => {
                document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
            });
        } else {
            window.scrollTo({ top: 0, behavior: "auto" });
        }

        const sections = navItems
            .map((item) => document.getElementById(item.section))
            .filter((section): section is HTMLElement => section !== null);
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
                if (visible) setActiveSection(visible.target.id);
            },
            { rootMargin: "-18% 0px -65% 0px", threshold: [0, 0.15, 0.35, 0.6] },
        );
        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, [location.pathname, location.hash]);

    return (
        <div className="site-shell min-h-screen bg-portfolio-bg text-portfolio-text-primary">
            <PetalCanvas />
            <header className="site-nav-wrap">
                <div className="site-nav">
                    <Link to="/" className="site-name" aria-label="Ashlesh Prabhu home">
                        Ashlesh Prabhu<span className="text-portfolio-accent">.</span>
                    </Link>
                    <nav aria-label="Main navigation" className="site-links">
                        {navItems.map((item) => {
                            const active = activeSection === item.section;
                            return (
                                <Link
                                    key={item.section}
                                    to={item.to}
                                    aria-current={active ? "page" : undefined}
                                    className={`site-link${active ? " is-active" : ""}`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>
                    <ThemeToggle />
                </div>
            </header>

            <div className="site-content">{children}</div>

            <footer className="site-footer">
                <div className="footer-scenery ink-edge ink-edge-flipped" aria-hidden="true">
                    <img className="theme-night-image" src="/scene/night.webp" alt="" loading="lazy" />
                    <img className="theme-day-image" src="/scene/day.webp" alt="" loading="lazy" />
                </div>
                <div className="footer-strip">
                    <span>Ashlesh Prabhu</span>
                    <Link to="/" className="footer-top">
                        Back to top <ArrowUp size={14} />
                    </Link>
                    <Link to="/work" className="footer-work">
                        Explore work <ArrowUpRight size={14} />
                    </Link>
                </div>
            </footer>
        </div>
    );
}

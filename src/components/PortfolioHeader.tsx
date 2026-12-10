import { ReactNode } from "react";
import { NavLink } from "react-router-dom";

const navItems = [
    { name: "Portfolio", path: "/" },
    { name: "Experience", path: "/experience" },
    { name: "Achievements", path: "/achievements" },
];

export function PortfolioHeader({ children }: { children?: ReactNode }) {
    return (
        <header className="sticky top-0 z-40 bg-portfolio-bg/90 backdrop-blur border-b border-portfolio-border">
            <nav className="flex items-center gap-8 px-6 lg:px-10 h-14">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        end
                        className={({ isActive }) =>
                            `relative font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                                isActive
                                    ? "text-portfolio-text-primary"
                                    : "text-portfolio-text-secondary hover:text-portfolio-text-primary"
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                {item.name}
                                {isActive && (
                                    <span className="absolute -bottom-[19px] left-0 right-0 h-px bg-portfolio-text-primary" />
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>
            {children}
        </header>
    );
}

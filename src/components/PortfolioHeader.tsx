import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export function PortfolioHeader() {
    const navigate = useNavigate();
    const location = useLocation();
    const navItems = [
        { name: "Portfolio", path: "/" },
        { name: "Experience", path: "/experience" }
    ];

    return (
        <header className="border-b border-portfolio-border bg-portfolio-bg/95 backdrop-blur supports-[backdrop-filter]:bg-portfolio-bg/60 sticky top-0 z-40">
        <div className="flex items-center justify-between px-6 py-4">
            {/* Navigation */}
            <nav className="flex items-center space-x-8">
            {navItems.map((item) => (
                <Button
                key={item.name}
                variant="ghost"
                onClick={() => navigate(item.path)}
                className={`${
                    location.pathname === item.path
                    ? "text-portfolio-accent" 
                    : "text-portfolio-text-secondary hover:text-portfolio-text-primary"
                } hover:bg-portfolio-hover transition-colors`}
                >
                {item.name}
                </Button>
            ))}
            </nav>

            {/* Filter */}
            <div className="flex items-center gap-4">
            <Select defaultValue="all">
                <SelectTrigger className="w-48 bg-portfolio-card border-portfolio-border focus:border-portfolio-accent">
                <Filter className="w-4 h-4 mr-2 text-portfolio-text-secondary" />
                <SelectValue placeholder="Filter projects" />
                </SelectTrigger>
                <SelectContent className="bg-portfolio-card border-portfolio-border">
                <SelectItem value="all" className="text-portfolio-text-primary hover:bg-portfolio-hover">All Projects</SelectItem>
                <SelectItem value="latest" className="text-portfolio-text-primary hover:bg-portfolio-hover">Latest</SelectItem>
                <SelectItem value="web" className="text-portfolio-text-primary hover:bg-portfolio-hover">Web Apps</SelectItem>
                <SelectItem value="react" className="text-portfolio-text-primary hover:bg-portfolio-hover">React</SelectItem>
                <SelectItem value="nextjs" className="text-portfolio-text-primary hover:bg-portfolio-hover">NextJS</SelectItem>
                <SelectItem value="typescript" className="text-portfolio-text-primary hover:bg-portfolio-hover">TypeScript</SelectItem>
                <SelectItem value="nodejs" className="text-portfolio-text-primary hover:bg-portfolio-hover">Node.js</SelectItem>
                <SelectItem value="mobile" className="text-portfolio-text-primary hover:bg-portfolio-hover">Mobile</SelectItem>
                <SelectItem value="ai" className="text-portfolio-text-primary hover:bg-portfolio-hover">AI/ML</SelectItem>
                </SelectContent>
            </Select>
            </div>
        </div>
        </header>
    );
}
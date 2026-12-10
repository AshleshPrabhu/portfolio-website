import { SidebarContent } from "@/components/SidebarContent";

export function PortfolioSidebar() {
    return (
        <aside className="w-80 shrink-0 h-screen sticky top-0 overflow-y-auto bg-portfolio-sidebar border-r border-portfolio-border hidden lg:block">
            <SidebarContent />
        </aside>
    );
}

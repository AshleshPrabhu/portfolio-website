import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { SidebarContent } from "@/components/SidebarContent";

export function MobileHeader() {
    return (
        <div className="lg:hidden flex items-center justify-between px-5 py-4 border-b border-portfolio-border">
            <span className="font-display text-2xl text-portfolio-text-primary">Ashlesh Prabhu</span>
            <Sheet>
                <SheetTrigger asChild>
                    <button
                        aria-label="Open profile"
                        className="p-2 -mr-2 text-portfolio-text-secondary hover:text-portfolio-accent transition-colors"
                    >
                        <Menu className="w-5 h-5" />
                    </button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80 bg-portfolio-sidebar border-portfolio-border p-0 overflow-y-auto">
                    <SidebarContent />
                </SheetContent>
            </Sheet>
        </div>
    );
}

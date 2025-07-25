import { PortfolioSidebar } from "@/components/PortfolioSidebar";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { MobileHeader } from "@/components/MobileHeader";
import { ProjectGrid } from "@/components/ProjectGrid";

const Index = () => {
    return (
        <div className="min-h-screen bg-portfolio-bg text-portfolio-text-primary">
            {/* Mobile Header */}
            <MobileHeader />
            
            {/* Desktop Layout */}
            <div className="flex">
                <PortfolioSidebar />
                <div className="flex-1 min-h-screen">
                    <PortfolioHeader />
                    <main>
                        <ProjectGrid />
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Index;

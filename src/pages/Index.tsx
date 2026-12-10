import { useSearchParams } from "react-router-dom";
import { PortfolioSidebar } from "@/components/PortfolioSidebar";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { MobileHeader } from "@/components/MobileHeader";
import { ProjectGrid } from "@/components/ProjectGrid";
import { ProjectTabs, type Tab } from "@/components/ProjectTabs";
import { categories } from "@/data/projects";

const Index = () => {
    const [params, setParams] = useSearchParams();
    const raw = params.get("tab");
    const tab: Tab = categories.some((c) => c.id === raw) ? (raw as Tab) : "all";

    const changeTab = (next: Tab) => {
        setParams(next === "all" ? {} : { tab: next }, { replace: true });
    };

    return (
        <div className="min-h-screen bg-portfolio-bg text-portfolio-text-primary">
            <MobileHeader />
            <div className="flex">
                <PortfolioSidebar />
                <div className="flex-1 min-w-0 min-h-screen">
                    <PortfolioHeader>
                        <ProjectTabs active={tab} onChange={changeTab} />
                    </PortfolioHeader>
                    <main>
                        <ProjectGrid tab={tab} />
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Index;

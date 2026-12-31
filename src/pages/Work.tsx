import { useSearchParams } from "react-router-dom";
import { ProjectGrid } from "@/components/ProjectGrid";
import { ProjectTabs, type Tab } from "@/components/ProjectTabs";
import { categories } from "@/data/projects";

export default function Work() {
    const [params, setParams] = useSearchParams();
    const raw = params.get("tab");
    const tab: Tab = categories.some((category) => category.id === raw) ? (raw as Tab) : "all";

    const changeTab = (next: Tab) => {
        setParams(next === "all" ? {} : { tab: next }, { replace: true });
    };

    return (
        <main id="work" className="work-page">
            <section className="work-intro">
                <p className="eyebrow">Selected work</p>
                <h1 className="font-display">A collection of things<br />I’ve made.</h1>
                <p>AI, web, Web3, and quantitative projects.</p>
            </section>
            <ProjectTabs active={tab} onChange={changeTab} />
            <ProjectGrid tab={tab} columns="three" />
        </main>
    );
}

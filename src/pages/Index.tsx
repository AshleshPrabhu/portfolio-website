import { ArrowDownRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import myimg from "@/assets/profile.png";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectCover } from "@/components/ProjectCover";
import { achievements, experiences, positions } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { email, location, resumeUrl, skillGroups, socialLinks } from "@/data/profile";

const featuredIds = ["incident-investigator", "hybrid-rag", "refind", "quantify"];
const featuredProjects = featuredIds.map((id) => projects.find((project) => project.id === id)!).filter(Boolean);
const remainingProjects = projects.filter((project) => !featuredIds.includes(project.id));

function SectionTitle({ index, title, note }: { index: string; title: string; note?: string }) {
    return (
        <div className="section-heading">
            <span className="section-index">{index}</span>
            <h2 className="font-display">{title}</h2>
            {note && <span className="section-note">{note}</span>}
        </div>
    );
}

function MoreWork() {
    return (
        <section className="page-section" aria-label="More work">
            <SectionTitle index="02" title="More work" note="Other things I've built" />
            <div className="more-work-list">
                {remainingProjects.map((project) => (
                    <Link
                        key={project.id}
                        to={`/project/${project.id}`}
                        className="more-work-row"
                    >
                        <span className="more-work-title">{project.title}</span>
                        <span className="more-work-description">{project.description}</span>
                        <span className="more-work-category">{project.categories[0]}</span>
                        <ArrowUpRight size={17} className="more-work-arrow" />
                        <span className="more-work-preview" aria-hidden="true">
                            <ProjectCover project={project} />
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
}

const Index = () => (
    <main className="home-page">
        <section id="home" className="hero-landscape" aria-label="Japanese landscape">
            <div className="hero-art ink-edge">
                <img className="theme-night-image" src="/scene/night.webp" alt="Moonlit lake, Mount Fuji, a pagoda and torii gate" fetchPriority="high" />
                <img className="theme-day-image" src="/scene/day.webp" alt="Sunrise over a lake, Mount Fuji, a pagoda and torii gate" fetchPriority="high" />
                <span className="hero-caption">日本の風景 <span>·</span> A quiet landscape</span>
            </div>
            <div className="hero-avatar-wrap">
                <img src={myimg} alt="Ashlesh Prabhu" className="hero-avatar" />
            </div>
        </section>

        <section className="intro-section">
            <div className="intro-copy">
                <p className="eyebrow">CS student at NITK · Available for hire</p>
                <h1 className="font-display">Hi, I’m Ashlesh,<br />a full stack developer.</h1>
                <p className="intro-summary">CS student at NITK. I build AI agents and web apps. Available for hire.</p>
                <div className="intro-links">
                    <a href={`mailto:${email}`}><Mail size={15} /> Email</a>
                    {socialLinks.map(({ icon: Icon, href, label }) => (
                        <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                            <Icon size={15} /> {label}
                        </a>
                    ))}
                    <a href={resumeUrl} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={15} /> Resume</a>
                </div>
            </div>
            <div className="intro-highlights" aria-label="Hackathon wins">
                <article className="highlight-card">
                    <span className="highlight-rank">Winner</span>
                    <h2 className="font-display">Chronoforge Hackathon</h2>
                    <p>Mind-Vault · Encrypted chat platform</p>
                </article>
                <article className="highlight-card">
                    <span className="highlight-rank">Track Winner</span>
                    <h2 className="font-display">Build for Billions</h2>
                    <p>Buy India Track</p>
                </article>
            </div>
        </section>

        <section id="work" className="page-section featured-section" aria-label="Selected projects">
            <SectionTitle index="01" title="Selected work" note="A few projects, with a little more detail" />
            <div className="featured-grid">
                {featuredProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
            </div>
            <Link to="/work" className="text-link all-work-link">View all work <ArrowUpRight size={16} /></Link>
        </section>

        <MoreWork />

        <section id="experience" className="page-section" aria-label="Experience">
            <SectionTitle index="03" title="Experience" note="Work and collaboration" />
            <div className="timeline">
                {experiences.map((experience) => (
                    <article key={experience.id} className="timeline-item">
                        <p className="eyebrow">{experience.duration}</p>
                        <div className="timeline-title-row">
                            <h3 className="font-display">{experience.title}</h3>
                            <span>{experience.company}</span>
                        </div>
                        <p className="timeline-location"><MapPin size={13} /> {experience.location}</p>
                        <p className="timeline-description">{experience.description}</p>
                        <ul className="timeline-points">
                            {experience.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
                        </ul>
                        <p className="timeline-tech">{experience.technologies.join(" · ")}</p>
                    </article>
                ))}
            </div>
        </section>

        <section className="page-section skills-section" aria-label="Skills">
            <SectionTitle index="04" title="Skills" note="Tools I work with" />
            <div className="skills-grid">
                {skillGroups.map((group) => (
                    <div className="skill-group" key={group.label}>
                        <p className="eyebrow">{group.label}</p>
                        <ul>{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                    </div>
                ))}
            </div>
        </section>

        <section id="wins" className="page-section wins-section" aria-label="Wins and roles">
            <SectionTitle index="05" title="Wins & roles" note="Recognition and community" />
            <ul className="wins-list">
                {achievements.map((achievement) => (
                    <li key={achievement.title} className="win-row">
                        <span className="win-rank">{achievement.rank}</span>
                        <div>
                            <h3>{achievement.title}</h3>
                            {achievement.note && <p>{achievement.note}</p>}
                        </div>
                        <span className="win-tag">{achievement.tag}</span>
                    </li>
                ))}
            </ul>
            <h3 className="eyebrow roles-label">Positions of responsibility</h3>
            <div className="roles-grid">
                {positions.map((position) => (
                    <article key={position.org} className="role-card">
                        <h4 className="font-display">{position.role}</h4>
                        <p className="role-org">{position.org}</p>
                        <p>{position.note}</p>
                    </article>
                ))}
            </div>
        </section>

        <section id="contact" className="contact-section page-section">
            <SectionTitle index="06" title="Get in touch" note="Have something in mind?" />
            <div className="contact-content">
                <div>
                    <h2 className="font-display">Let’s make<br />something thoughtful.</h2>
                    <a href={`mailto:${email}`} className="contact-email">{email} <ArrowUpRight size={18} /></a>
                </div>
                <div className="contact-details">
                    <p><MapPin size={15} /> {location}</p>
                    <p><span className="availability-dot" /> Available for hire</p>
                    <div className="contact-socials">
                        {socialLinks.map(({ icon: Icon, href, label }) => (
                            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                                <Icon size={18} />
                            </a>
                        ))}
                    </div>
                    <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="text-link">Resume <ArrowDownRight size={15} /></a>
                </div>
            </div>
        </section>
    </main>
);

export default Index;

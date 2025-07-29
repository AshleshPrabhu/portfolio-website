import { PortfolioSidebar } from "@/components/PortfolioSidebar";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { MobileHeader } from "@/components/MobileHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar, MapPin } from "lucide-react";

const Experience = () => {
    const experiences = [
        {
            id: 1,
            title: "Backend Developer",
            company: "TEDxNITK",
            location: "NITK",
            duration: "JAN 2025 - present",
            description: "Contributed to backend of game launched by tedx on its event.",
            technologies: ["NextJS", "JavaScript"],
            achievements: [
                "Wrote Backend of the game launched by TEDxNITK",
            ]
        },
        {
            id: 2,
            title: "Full Stack Developer",
            company: "Freelance",
            location: "NITK",
            duration: "3 months",
            description: "Developed Admin pannel, calendar feature, backend of the website",
            technologies: ["React", "JavaScript", "MaterialUI", "Freelance"],
            achievements: [
                "Built Calendar feature of the website",
                "Built Admin pannel of the website(ui+backend)",
            ]
        },
        {
            id: 3,
            title: "Full Stack Developer",
            company: "Yuva Vaani",
            location: "Mangalore ,karnataka,India",
            duration: "Sep 2024 - Jan 2025",
            description: "Worked on Map feature using react leaflet , and worked on backend",
            technologies: ["NextJS", "JavaScript", "MaterialUI", "React-Leaflet"],
            achievements: [
                "Implemented map feature using react leaflet",
                "Located partner universities and its radio stations in map",
            ]
        },
    ];

    return (
        <div className="min-h-screen bg-portfolio-bg text-portfolio-text-primary">
            <MobileHeader />
            <div className="flex">
                <PortfolioSidebar />
                <div className="flex-1 min-h-screen">
                <PortfolioHeader />
                <main className="p-6 lg:p-8">
                    <div className="max-w-4xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-portfolio-text-primary mb-2">Experience</h1>
                        <p className="text-portfolio-text-secondary">My professional journey and career milestones</p>
                    </div>

                    <div className="space-y-6">
                        {experiences.map((exp, index) => (
                        <Card key={exp.id} className="bg-portfolio-card border-portfolio-border hover:shadow-accent transition-all duration-300">
                            <CardHeader>
                            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                                <div className="flex-1">
                                <CardTitle className="text-xl text-portfolio-text-primary mb-2">{exp.title}</CardTitle>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-portfolio-text-secondary">
                                    <div className="flex items-center gap-2">
                                    <Building2 className="w-4 h-4" />
                                    <span className="font-medium">{exp.company}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4" />
                                    <span>{exp.location}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    <span>{exp.duration}</span>
                                    </div>
                                </div>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                {exp.technologies.map((tech) => (
                                    <Badge 
                                    key={tech} 
                                    variant="secondary" 
                                    className="bg-portfolio-hover border-portfolio-border text-portfolio-text-primary"
                                    >
                                    {tech}
                                    </Badge>
                                ))}
                                </div>
                            </div>
                            </CardHeader>
                            <CardContent>
                            <p className="text-portfolio-text-secondary mb-4">{exp.description}</p>
                            
                            <div>
                                <h4 className="font-semibold text-portfolio-text-primary mb-2">Key Achievements:</h4>
                                <ul className="space-y-1">
                                {exp.achievements.map((achievement, i) => (
                                    <li key={i} className="text-portfolio-text-secondary flex items-start gap-2">
                                    <span className="text-portfolio-accent mt-1.5">•</span>
                                    <span>{achievement}</span>
                                    </li>
                                ))}
                                </ul>
                            </div>
                            </CardContent>
                        </Card>
                        ))}
                    </div>

                    {/* Career Summary */}
                    <Card className="mt-8 bg-gradient-primary/10 border-portfolio-accent/20">
                        <CardContent className="p-6">
                        <h3 className="text-xl font-bold text-portfolio-text-primary mb-4">Career Summary</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="text-center">
                            <div className="text-2xl font-bold text-portfolio-accent mb-1">1</div>
                            <div className="text-portfolio-text-secondary">Years Experience</div>
                            </div>
                            <div className="text-center">
                            <div className="text-2xl font-bold text-portfolio-accent mb-1">3+</div>
                            <div className="text-portfolio-text-secondary">Projects Completed</div>
                            </div>
                            <div className="text-center">
                            <div className="text-2xl font-bold text-portfolio-accent mb-1">2</div>
                            <div className="text-portfolio-text-secondary">Companies</div>
                            </div>
                        </div>
                        </CardContent>
                    </Card>
                    </div>
                </main>
                </div>
            </div>
        </div>
    );
};

export default Experience;
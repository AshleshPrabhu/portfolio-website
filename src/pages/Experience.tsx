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
        title: "Senior Full Stack Developer",
        company: "TechCorp Solutions",
        location: "San Francisco, CA",
        duration: "2022 - Present",
        description: "Leading development of scalable web applications using React, Node.js, and AWS. Mentoring junior developers and implementing best practices for code quality and deployment.",
        technologies: ["React", "TypeScript", "Node.js", "AWS", "PostgreSQL", "Docker"],
        achievements: [
            "Reduced application load time by 40% through optimization",
            "Led a team of 5 developers on major product redesign",
            "Implemented CI/CD pipeline reducing deployment time by 60%"
        ]
        },
        {
        id: 2,
        title: "Full Stack Developer",
        company: "Digital Innovations Inc",
        location: "Austin, TX",
        duration: "2020 - 2022",
        description: "Developed and maintained multiple client-facing applications using modern web technologies. Collaborated with design teams to create responsive and user-friendly interfaces.",
        technologies: ["React", "Next.js", "Express", "MongoDB", "Tailwind CSS"],
        achievements: [
            "Built 15+ responsive web applications from scratch",
            "Improved user engagement by 35% through UX enhancements",
            "Integrated third-party APIs for payment and analytics"
        ]
        },
        {
        id: 3,
        title: "Frontend Developer",
        company: "StartupHub",
        location: "Remote",
        duration: "2019 - 2020",
        description: "Focused on creating modern, responsive user interfaces for early-stage startups. Worked closely with founders to translate ideas into functional web applications.",
        technologies: ["React", "JavaScript", "SASS", "Webpack", "Firebase"],
        achievements: [
            "Delivered 8 MVPs for different startups",
            "Achieved 95% cross-browser compatibility",
            "Reduced development time by implementing reusable components"
        ]
        },
        {
        id: 4,
        title: "Junior Web Developer",
        company: "WebCraft Agency",
        location: "New York, NY",
        duration: "2018 - 2019",
        description: "Started career developing websites for small businesses and learning modern web development practices. Gained experience in both frontend and backend technologies.",
        technologies: ["HTML/CSS", "JavaScript", "PHP", "MySQL", "WordPress"],
        achievements: [
            "Created 20+ business websites",
            "Learned React and modern JavaScript frameworks",
            "Improved website performance scores by 50%"
        ]
        }
    ];

    return (
        <div className="min-h-screen bg-portfolio-bg text-portfolio-text-primary">
            {/* Mobile Header */}
            <MobileHeader />
            
            {/* Desktop Layout */}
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
                            <div className="text-2xl font-bold text-portfolio-accent mb-1">5+</div>
                            <div className="text-portfolio-text-secondary">Years Experience</div>
                            </div>
                            <div className="text-center">
                            <div className="text-2xl font-bold text-portfolio-accent mb-1">50+</div>
                            <div className="text-portfolio-text-secondary">Projects Completed</div>
                            </div>
                            <div className="text-center">
                            <div className="text-2xl font-bold text-portfolio-accent mb-1">4</div>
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
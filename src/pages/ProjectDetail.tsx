import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Github, ExternalLink, Calendar, Users, Lightbulb, Target } from "lucide-react";
import { PortfolioSidebar } from "@/components/PortfolioSidebar";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { MobileHeader } from "@/components/MobileHeader";
// import project1 from "@/assets/project-1.jpg";
// import project2 from "@/assets/project-2.jpg";
// import project3 from "@/assets/project-3.jpg";

const projectsData = [
    {
        id: "paste-vault",
        title: "Paste Vault",
        description: "A Simple Rust App which records and stores the clipboard history in real time made with tauri, rust",
        longDescription: "Paste Vault is a powerful desktop application built with Rust and Tauri that revolutionizes clipboard management. It runs silently in the background, capturing and storing your clipboard history in real-time, allowing you to access previously copied content instantly.",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["Rust", "Tauri", "React", "TypeScript"],
        githubUrl: "#",
        liveUrl: "#",
        duration: "3 months",
        team: "Solo project",
        challenges: [
        "Implementing efficient real-time clipboard monitoring",
        "Creating a cross-platform desktop application",
        "Optimizing memory usage for large clipboard histories"
        ],
        features: [
        "Real-time clipboard history tracking",
        "Search and filter clipboard entries",
        "Cross-platform desktop application",
        "Lightweight and performant"
        ],
        learnings: [
        "Mastered Rust programming language",
        "Learned Tauri framework for desktop apps",
        "Gained experience with cross-platform development"
        ]
    },
    {
        id: "sushinime",
        title: "Sushinime",
        description: "A working Complete anime watching website inspired by Netflix",
        longDescription: "Sushinime is a comprehensive anime streaming platform that provides a Netflix-like experience for anime enthusiasts. Built with modern web technologies, it offers seamless streaming, user management, and a beautiful interface.",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["NextJS", "TypeScript", "Consumet", "Redis"],
        githubUrl: "#",
        liveUrl: "#",
        duration: "4 months",
        team: "2 developers",
        challenges: [
        "Implementing video streaming with multiple quality options",
        "Creating a responsive and intuitive user interface",
        "Optimizing performance for large anime databases"
        ],
        features: [
        "HD video streaming with quality selection",
        "User authentication and profiles",
        "Watchlist and favorites management",
        "Advanced search and filtering"
        ],
        learnings: [
        "Advanced NextJS and TypeScript development",
        "Video streaming implementation",
        "Redis caching strategies"
        ]
    },
    {
        id: "sushi-stash-api",
        title: "Sushi Stash API",
        description: "Added Api Support for developers to use free image hosting",
        longDescription: "Sushi Stash API is a robust REST API that provides developers with free image hosting capabilities. It offers secure upload, storage, and retrieval of images with various optimization options.",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["NextJS"],
        githubUrl: "#",
        liveUrl: "#",
        duration: "2 months",
        team: "Solo project",
        challenges: [
        "Implementing secure file upload mechanisms",
        "Creating rate limiting and abuse prevention",
        "Optimizing image storage and delivery"
        ],
        features: [
        "RESTful API for image operations",
        "Multiple image format support",
        "API key authentication",
        "Usage analytics and limits"
        ],
        learnings: [
        "API design best practices",
        "File handling and storage optimization",
        "Security implementation for public APIs"
        ]
    }
];

export default function ProjectDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const project = projectsData.find(p => p.id === id);
    
    if (!project) {
        return (
        <div className="min-h-screen bg-portfolio-bg text-portfolio-text-primary flex items-center justify-center">
            <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Project not found</h1>
            <Button onClick={() => navigate("/")} variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Portfolio
            </Button>
            </div>
        </div>
        );
    }

    return (
        <div className="min-h-screen bg-portfolio-bg text-portfolio-text-primary">
        {/* Mobile Header */}
        <MobileHeader />
        
        {/* Desktop Layout */}
        <div className="flex">
            <PortfolioSidebar />
            <div className="flex-1 min-h-screen">
            <PortfolioHeader />
            <main className="p-6">
                {/* Back Button */}
                <Button 
                onClick={() => navigate("/")} 
                variant="ghost" 
                className="mb-6 hover:bg-portfolio-hover"
                >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Portfolio
                </Button>

                {/* Project Header */}
                <div className="mb-8">
                <div className="aspect-video bg-portfolio-card rounded-lg overflow-hidden mb-6">
                    <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                    />
                </div>
                
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                    <div className="flex-1">
                    <h1 className="text-3xl font-bold text-portfolio-text-primary mb-4">
                        {project.title}
                    </h1>
                    <p className="text-lg text-portfolio-text-secondary mb-6">
                        {project.longDescription}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.map((tech) => (
                        <Badge 
                            key={tech}
                            variant="secondary"
                            className="bg-portfolio-card hover:bg-portfolio-hover border-portfolio-border text-portfolio-text-primary"
                        >
                            {tech}
                        </Badge>
                        ))}
                    </div>
                    </div>

                    <div className="flex gap-3">
                    {project.githubUrl && (
                        <Button
                        variant="outline"
                        className="border-portfolio-border hover:bg-portfolio-hover"
                        asChild
                        >
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="w-4 h-4 mr-2" />
                            View Code
                        </a>
                        </Button>
                    )}
                    {project.liveUrl && (
                        <Button
                        className="bg-gradient-primary hover:shadow-accent"
                        asChild
                        >
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Live Demo
                        </a>
                        </Button>
                    )}
                    </div>
                </div>
                </div>

                {/* Project Details Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Project Info */}
                <Card className="bg-gradient-card border-portfolio-border">
                    <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-portfolio-text-primary">
                        <Calendar className="w-5 h-5" />
                        Project Information
                    </CardTitle>
                    </CardHeader>
                    <CardContent>
                    <div className="space-y-3">
                        <div>
                        <span className="text-portfolio-text-secondary">Duration:</span>
                        <span className="ml-2 text-portfolio-text-primary">{project.duration}</span>
                        </div>
                        <div>
                        <span className="text-portfolio-text-secondary">Team:</span>
                        <span className="ml-2 text-portfolio-text-primary">{project.team}</span>
                        </div>
                    </div>
                    </CardContent>
                </Card>

                {/* Key Features */}
                <Card className="bg-gradient-card border-portfolio-border">
                    <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-portfolio-text-primary">
                        <Target className="w-5 h-5" />
                        Key Features
                    </CardTitle>
                    </CardHeader>
                    <CardContent>
                    <ul className="space-y-2">
                        {project.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-portfolio-text-secondary">
                            <div className="w-2 h-2 bg-portfolio-accent rounded-full mt-2 flex-shrink-0"></div>
                            {feature}
                        </li>
                        ))}
                    </ul>
                    </CardContent>
                </Card>
                </div>

                {/* Challenges & Learnings */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Challenges */}
                <Card className="bg-gradient-card border-portfolio-border">
                    <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-portfolio-text-primary">
                        <Users className="w-5 h-5" />
                        Challenges Overcome
                    </CardTitle>
                    </CardHeader>
                    <CardContent>
                    <ul className="space-y-3">
                        {project.challenges.map((challenge, index) => (
                        <li key={index} className="text-portfolio-text-secondary">
                            <span className="text-portfolio-accent font-medium">•</span> {challenge}
                        </li>
                        ))}
                    </ul>
                    </CardContent>
                </Card>

                {/* Learnings */}
                <Card className="bg-gradient-card border-portfolio-border">
                    <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-portfolio-text-primary">
                        <Lightbulb className="w-5 h-5" />
                        Key Learnings
                    </CardTitle>
                    </CardHeader>
                    <CardContent>
                    <ul className="space-y-3">
                        {project.learnings.map((learning, index) => (
                        <li key={index} className="text-portfolio-text-secondary">
                            <span className="text-portfolio-accent font-medium">•</span> {learning}
                        </li>
                        ))}
                    </ul>
                    </CardContent>
                </Card>
                </div>
            </main>
            </div>
        </div>
        </div>
    );
}
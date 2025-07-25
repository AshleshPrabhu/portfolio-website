import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Github, ExternalLink, Eye } from "lucide-react";
import { Link } from "react-router-dom";

interface ProjectCardProps {
    id: string;
    title: string;
    description: string;
    image: string;
    technologies: string[];
    githubUrl?: string;
    liveUrl?: string;
}

export function ProjectCard({ 
    id,
    title, 
    description, 
    image, 
    technologies, 
    githubUrl, 
    liveUrl 
    }: ProjectCardProps) {
    return (
        <Card className="bg-gradient-card hover:bg-gradient-hover border-portfolio-border shadow-card hover:shadow-hover transition-all duration-300 group">
        <div className="aspect-video bg-portfolio-card rounded-t-lg overflow-hidden">
            <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
        </div>
        
        <CardHeader className="pb-3">
            <CardTitle className="text-portfolio-text-primary group-hover:text-portfolio-accent transition-colors">
            {title}
            </CardTitle>
            <CardDescription className="text-portfolio-text-secondary text-sm">
            {description}
            </CardDescription>
        </CardHeader>

        <CardContent className="pt-0">
            <div className="flex flex-wrap gap-1.5 mb-4">
            {technologies.map((tech) => (
                <Badge 
                key={tech}
                variant="secondary"
                className="text-xs bg-portfolio-card hover:bg-portfolio-hover border-portfolio-border text-portfolio-text-secondary"
                >
                {tech}
                </Badge>
            ))}
            </div>

            <div className="flex gap-2 mb-3">
            <Button
                variant="outline"
                size="sm"
                className="flex-1 border-portfolio-border hover:bg-portfolio-hover hover:border-portfolio-accent"
                asChild
            >
                <Link to={`/project/${id}`}>
                <Eye className="w-3 h-3 mr-1" />
                View Details
                </Link>
            </Button>
            </div>
            
            <div className="flex gap-2">
            {githubUrl && (
                <Button
                variant="outline"
                size="sm"
                className="flex-1 border-portfolio-border hover:bg-portfolio-hover hover:border-portfolio-accent"
                asChild
                >
                <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="w-3 h-3 mr-1" />
                    GitHub
                </a>
                </Button>
            )}
            {liveUrl && (
                <Button
                variant="outline"
                size="sm"
                className="flex-1 border-portfolio-border hover:bg-portfolio-hover hover:border-portfolio-accent"
                asChild
                >
                <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-3 h-3 mr-1" />
                    Live Demo
                </a>
                </Button>
            )}
            </div>
        </CardContent>
        </Card>
    );
}
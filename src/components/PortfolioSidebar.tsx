import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MapPin, Mail, Github, Linkedin, Twitter, Download } from "lucide-react";

export function PortfolioSidebar() {
    const skills = [
        "NextJS", "React", "Node.js", "Express", "TypeScript", 
        "Angular", "HTML/CSS", "SQL", "Postgres", "MongoDB", "Vercel"
    ];

    const socialLinks = [
        { icon: Github, href: "#", label: "GitHub" },
        { icon: Linkedin, href: "#", label: "LinkedIn" },
        { icon: Twitter, href: "#", label: "Twitter" }
    ];

    return (
        <div className="w-80 min-h-screen bg-portfolio-sidebar border-r border-portfolio-border p-6 hidden lg:flex flex-col">
        {/* Profile Section */}
        <div className="text-center mb-8">
            <Avatar className="w-32 h-32 mx-auto mb-4 shadow-accent">
            <AvatarImage src={"https://www.freepik.com/premium-psd/contact-icon-illustration-isolated_397062168.htm#fromView=keyword&page=1&position=5&uuid=04532b2e-0811-4914-aedc-13911a6f1db2&query=User+Profile"} alt="Profile" />
            <AvatarFallback>TG</AvatarFallback>
            </Avatar>
            <h1 className="text-2xl font-bold text-portfolio-text-primary mb-2">Ashlesh Prabhu</h1>
            <p className="text-portfolio-text-secondary">Full Stack Developer</p>
        </div>

        {/* Skills Section */}
        <div className="mb-8">
            <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
                <Badge 
                key={skill} 
                variant="secondary" 
                className="bg-portfolio-card hover:bg-portfolio-hover border-portfolio-border text-portfolio-text-primary transition-colors"
                >
                {skill}
                </Badge>
            ))}
            </div>
        </div>

        {/* Resume Button */}
        <Button 
            className="mb-8 bg-gradient-primary hover:shadow-accent transition-all duration-300"
            size="lg"
        >
            <Download className="w-4 h-4 mr-2" />
            Resume
        </Button>

        {/* Contact Info */}
        <div className="mb-8">
            <h3 className="text-lg font-semibold text-portfolio-text-primary mb-4">Contact Info</h3>
            <div className="space-y-3">
            <div className="flex items-center gap-3 text-portfolio-text-secondary">
                <Mail className="w-4 h-4" />
                <span className="text-sm">ashlesh.prabhu5@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 text-portfolio-text-secondary">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">India</span>
            </div>
            <div className="flex items-center gap-3 text-portfolio-accent">
                <div className="w-2 h-2 bg-portfolio-accent rounded-full"></div>
                <span className="text-sm">Available for hire</span>
            </div>
            </div>
        </div>

        {/* Social Links */}
        <div className="mb-8">
            <h3 className="text-lg font-semibold text-portfolio-text-primary mb-4">Social Links</h3>
            <div className="flex gap-3">
            {socialLinks.map((social) => (
                <Button
                key={social.label}
                variant="ghost"
                size="icon"
                className="hover:bg-portfolio-hover hover:text-portfolio-accent transition-colors"
                asChild
                >
                <a href={social.href} target="_blank" rel="noopener noreferrer">
                    <social.icon className="w-5 h-5" />
                </a>
                </Button>
            ))}
            </div>
        </div>

        {/* Footer */}
        <div className="mt-auto">
            <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-portfolio-text-primary">Portfolio</span>
            <Button 
                variant="outline" 
                size="sm"
                className="border-portfolio-border hover:bg-portfolio-hover"
            >
                Contact Me →
            </Button>
            </div>
        </div>
        </div>
    );
}
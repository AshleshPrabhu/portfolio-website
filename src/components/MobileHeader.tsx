import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Menu, Search, MapPin, Mail, Github, Linkedin, Twitter, Download } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
// import profileAvatar from "@/assets/profile-avatar.jpg";

export function MobileHeader() {
    const navigate = useNavigate();
    const location = useLocation();
    const navItems = [
        { name: "Portfolio", path: "/" },
        { name: "Experience", path: "/experience" }
    ];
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
        <header className="lg:hidden border-b border-portfolio-border bg-portfolio-bg/95 backdrop-blur supports-[backdrop-filter]:bg-portfolio-bg/60 sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-3">
            {/* Mobile Menu */}
            <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-portfolio-hover">
                <Menu className="w-5 h-5" />
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 bg-portfolio-sidebar border-portfolio-border p-0">
                <div className="p-6 flex flex-col h-full">
                {/* Profile Section */}
                <div className="text-center mb-6">
                    <Avatar className="w-24 h-24 mx-auto mb-3 shadow-accent">
                    <AvatarImage src={"https://www.freepik.com/free-psd/contact-icon-illustration-isolated_397057724.htm#fromView=keyword&page=1&position=2&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile"} alt="Profile" />
                    <AvatarFallback>TG</AvatarFallback>
                    </Avatar>
                    <h1 className="text-xl font-bold text-portfolio-text-primary mb-1">Ashlesh Prabhu</h1>
                    <p className="text-portfolio-text-secondary text-sm">Full Stack Developer</p>
                </div>

                {/* Skills Section */}
                <div className="mb-6">
                    <div className="flex flex-wrap gap-1.5">
                    {skills.map((skill) => (
                        <Badge 
                        key={skill} 
                        variant="secondary" 
                        className="text-xs bg-portfolio-card hover:bg-portfolio-hover border-portfolio-border text-portfolio-text-primary transition-colors"
                        >
                        {skill}
                        </Badge>
                    ))}
                    </div>
                </div>

                {/* Resume Button */}
                <Button 
                    className="mb-6 bg-gradient-primary hover:shadow-accent transition-all duration-300"
                    size="lg"
                >
                    <Download className="w-4 h-4 mr-2" />
                    Resume
                </Button>

                {/* Contact Info */}
                <div className="mb-6">
                    <h3 className="text-base font-semibold text-portfolio-text-primary mb-3">Contact Info</h3>
                    <div className="space-y-2">
                    <div className="flex items-center gap-2 text-portfolio-text-secondary">
                        <Mail className="w-3 h-3" />
                        <span className="text-xs">tushitgarg123@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-2 text-portfolio-text-secondary">
                        <MapPin className="w-3 h-3" />
                        <span className="text-xs">India</span>
                    </div>
                    <div className="flex items-center gap-2 text-portfolio-accent">
                        <div className="w-1.5 h-1.5 bg-portfolio-accent rounded-full"></div>
                        <span className="text-xs">Available for hire</span>
                    </div>
                    </div>
                </div>

                {/* Social Links */}
                <div className="mb-6">
                    <h3 className="text-base font-semibold text-portfolio-text-primary mb-3">Social Links</h3>
                    <div className="flex gap-2">
                    {socialLinks.map((social) => (
                        <Button
                        key={social.label}
                        variant="ghost"
                        size="icon"
                        className="hover:bg-portfolio-hover hover:text-portfolio-accent transition-colors h-8 w-8"
                        asChild
                        >
                        <a href={social.href} target="_blank" rel="noopener noreferrer">
                            <social.icon className="w-4 h-4" />
                        </a>
                        </Button>
                    ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-auto">
                    <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-portfolio-text-primary">Portfolio</span>
                    <Button 
                        variant="outline" 
                        size="sm"
                        className="border-portfolio-border hover:bg-portfolio-hover text-xs"
                    >
                        Contact Me →
                    </Button>
                    </div>
                </div>
                </div>
            </SheetContent>
            </Sheet>

            {/* Logo/Title */}
            <div className="flex items-center gap-4">
            <h1 className="text-lg font-bold text-portfolio-text-primary">Ashlesh Prabhu</h1>
            <nav className="hidden sm:flex items-center space-x-4">
                {navItems.map((item) => (
                <Button
                    key={item.name}
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate(item.path)}
                    className={`${
                    location.pathname === item.path
                        ? "text-portfolio-accent" 
                        : "text-portfolio-text-secondary hover:text-portfolio-text-primary"
                    } hover:bg-portfolio-hover transition-colors`}
                >
                    {item.name}
                </Button>
                ))}
            </nav>
            </div>

            {/* Search */}
            <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hover:bg-portfolio-hover sm:hidden">
                <Search className="w-4 h-4" />
            </Button>
            <div className="relative hidden sm:block">
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 w-3 h-3 text-portfolio-text-secondary" />
                <Input
                placeholder="Search"
                className="pl-8 w-32 h-8 bg-portfolio-card border-portfolio-border focus:border-portfolio-accent text-sm"
                />
            </div>
            </div>
        </div>
        </header>
    );
}
import { ProjectCard } from "./ProjectCard";
// import project1 from "@/assets/project-1.jpg";
// import project2 from "@/assets/project-2.jpg";
// import project3 from "@/assets/project-3.jpg";

export function ProjectGrid() {
    const projects = [
        {
        id: "paste-vault",
        title: "Paste Vault",
        description: "A Simple Rust App which records and stores the clipboard history in real time made with tauri, rust",
        image: "https://www.freepik.com/premium-vector/man-professional-business-casual-young-avatar-icon-illustration_270519258.htm#fromView=keyword&page=1&position=16&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["Rust", "Tauri", "React", "TypeScript"],
        githubUrl: "#",
        liveUrl: "#"
        },
        {
        id: "sushinime",
        title: "Sushinime",
        description: "A working Complete anime watching website inspired by Netflix",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["NextJS", "TypeScript", "Consumet", "Redis"],
        githubUrl: "#",
        liveUrl: "#"
        },
        {
        id: "sushi-stash-api",
        title: "Sushi Stash API",
        description: "Added Api Support for developers to use free image hosting",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["NextJS"],
        githubUrl: "#",
        liveUrl: "#"
        },
        {
        id: "sushi-stash",
        title: "Sushi Stash",
        description: "Unlimited Image Hosting Provided",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["NextJS", "TypeScript", "Postgres", "Shadcn", "Telegram"],
        githubUrl: "#",
        liveUrl: "#"
        },
        {
        id: "devp",
        title: "DevP",
        description: "A CMS for Developer Portfolios!",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["NextJS", "ReactJS", "TypeScript", "Shadcn", "Postgres"],
        githubUrl: "#",
        liveUrl: "#"
        },
        {
        id: "ping-pilot",
        title: "Ping Pilot",
        description: "A cutting-edge web application for real-time Monitoring",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["NextJS", "TypeScript", "Shadcn", "Postgres", "Cron"],
        githubUrl: "#",
        liveUrl: "#"
        },
        {
        id: "taskflow-pro",
        title: "TaskFlow Pro",
        description: "Advanced project management tool with real-time collaboration features",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Tailwind"],
        githubUrl: "#",
        liveUrl: "#"
        },
        {
        id: "cryptotracker",
        title: "CryptoTracker",
        description: "Real-time cryptocurrency price tracking and portfolio management",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["Vue.js", "Express", "Chart.js", "WebSocket", "Redis"],
        githubUrl: "#",
        liveUrl: "#"
        },
        {
        id: "ai-content-creator",
        title: "AI Content Creator",
        description: "GPT-powered content generation platform for bloggers and marketers",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["Python", "FastAPI", "OpenAI", "React", "PostgreSQL"],
        githubUrl: "#",
        liveUrl: "#"
        },
        {
        id: "ecotrack",
        title: "EcoTrack",
        description: "Carbon footprint tracking app with sustainability recommendations",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["React Native", "Firebase", "Node.js", "Chart.js"],
        githubUrl: "#",
        liveUrl: "#"
        },
        {
        id: "codeshare-hub",
        title: "CodeShare Hub",
        description: "Collaborative code sharing platform with live editing and version control",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["NextJS", "Monaco Editor", "WebSocket", "Git", "Docker"],
        githubUrl: "#",
        liveUrl: "#"
        },
        {
        id: "fitnesspal-pro",
        title: "FitnessPal Pro",
        description: "Comprehensive fitness tracking app with AI-powered workout recommendations",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["Flutter", "Dart", "TensorFlow", "Firebase", "Stripe"],
        githubUrl: "#",
        liveUrl: "#"
        },
        {
        id: "clouddocs",
        title: "CloudDocs",
        description: "Document collaboration platform with real-time editing and sharing",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["Angular", "NestJS", "WebRTC", "MongoDB", "S3"],
        githubUrl: "#",
        liveUrl: "#"
        },
        {
        id: "marketiq",
        title: "MarketIQ",
        description: "Stock market analysis tool with predictive analytics and alerts",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["Python", "Pandas", "Scikit-learn", "FastAPI", "React"],
        githubUrl: "#",
        liveUrl: "#"
        },
        {
        id: "eventmaster",
        title: "EventMaster",
        description: "Event management platform with ticket sales and attendee tracking",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["Laravel", "PHP", "MySQL", "Stripe", "Vue.js"],
        githubUrl: "#",
        liveUrl: "#"
        },
        {
        id: "devtools-suite",
        title: "DevTools Suite",
        description: "Collection of developer productivity tools and utilities",
        image: "https://www.freepik.com/premium-photo/3d-profile-button_133709881.htm#fromView=keyword&page=1&position=15&uuid=489232b1-a57e-4aa1-b457-f1b8b7b975c8&query=User+Profile",
        technologies: ["Electron", "TypeScript", "Node.js", "React", "SQLite"],
        githubUrl: "#",
        liveUrl: "#"
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-6">
        {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
        ))}
        </div>
    );
}
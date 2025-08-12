import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Github, ExternalLink, Calendar, Users, Lightbulb, Target } from "lucide-react";
import { PortfolioSidebar } from "@/components/PortfolioSidebar";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { MobileHeader } from "@/components/MobileHeader";
import aisaas from "@/assets/ai-saas.png"
import tokenmanager from "@/assets/token-manager.png"
import webwallet from "@/assets/web-wallet.png"
import fotodukaan from "@/assets/fotodukaan.png"
import deardriving from "@/assets/deardriving.png"
import ktin from "@/assets/ktin.png"
import tokendapp from "@/assets/tokendapp.png"


const projectsData = [
    {
        id: "ktin-react",
        title: "KTIN",
        description: "A website which allows videocalling with random users",
        longDescription: "KTIN is a website which allows you to video call with random users , it is built with react and uses webRTC for video calling",
        image: ktin,
        technologies: ["Prisma", "Websockets", "ReactJS", "TypeScript","Tailwind","WebRTC"],
        githubUrl: "https://github.com/AshleshPrabhu/KTIN-REACT",
        liveUrl: "https://ktin-react.vercel.app/",
        duration: "1 month",
        team: "Solo project",
        challenges: [
            "Implementing WebRTC for video calling",
            "Ensuring smooth user experience"
        ],
        features: [
            "Random video calling",
            "User authentication",
            "Responsive design"
        ],
        learnings: [
            "Gained experience with WebRTC",
            "Improved ReactJS skills",
        ]
    },
    {
        id: "ai-saas",
        title: "Ai Saas",
        description: "A Saas built with typescript which uses cloudinary api",
        longDescription: "A Saas built with typescript which uses cloudinary api for image / video transformation, and display code using monaco editor",
        image: aisaas,
        technologies: ["Prisma", "ShadCn", "NextJS", "TypeScript","Tailwind","Razorpay"],
        githubUrl: "https://github.com/AshleshPrabhu/ai-saas",
        liveUrl: "https://ai-saas-pink-chi.vercel.app/",
        duration: "15 days",
        team: "Solo project",
        challenges: [
            "Implementing efficient code display",
            "Creating starter code for each api",
        ],
        features: [
            "Code display for the feature using monaco",
            "Dashboard feature for premium user",
            "Lightweight and performant"
        ],
        learnings: [
            "Learned Razorpay integration",
            "Learned Monaco integration",
            "Gained experience with ui"
        ]
    },
    {
        id: "token-dapp",
        title: "Token Dashboard",
        description: "A dashboard for managing and visualizing token data on the Ethereum blockchain.",
        longDescription: "Token Dashboard is a comprehensive platform for users to manage their token assets on the Ethereum blockchain. It provides real-time data visualization and analytics tools(mint , burn , transfer , balance , transaction history).",
        image: tokendapp,
        technologies: ["Prisma", "Solidity", "NextJS", "TypeScript","Tailwind","Foundry"],
        githubUrl: "https://github.com/AshleshPrabhu/token-dapp",
        liveUrl: "https://token-dapp-rosy.vercel.app/",
        duration: "1 month",
        team: "Solo project",
        challenges: [
            "Implementing real-time data updates",
            "Ensuring data accuracy and security"
        ],
        features: [
            "Token balance visualization",
            "Transaction history tracking",
            "User-friendly dashboard"
        ],
        learnings: [
            "Gained experience with Ethereum smart contracts and frontend using wagmi , ethers",
            "Learned about blockchain data structures"
        ]
    },
    {
        id: "token-manager",
        title: "token manager",
        description: "A token managing website in solana . Create new tokens using token 22 program easily",
        longDescription: "Token manager is the website which lets you create a token with meta data using solana token 22 program . It also lets you check all of your token.",
        image: tokenmanager,
        technologies: ["React", "JavaScript", "Web3Js", "Tailwind","IPFS"],
        githubUrl: "https://github.com/AshleshPrabhu/token-manager",
        liveUrl: "https://token-manager-ashy.vercel.app/",
        duration: "20 days",
        team: "Solo Project",
        challenges: [
            "Using solana web3js in react",
            "Creating IPFS hash after stroring data in blockchain",
        ],
        features: [
            "Storage of metadata using pinata",
            "Display of all token present in wallet",
            "Send token/sol",
        ],
        learnings: [
            "Solana frontend using solana/web3",
            "Fetching metadata from tokens",
            "IPFS working"
        ]
    },
    {
        id: "web-wallet",
        title: "Web Wallet",
        description: "A Web based wallet which supports both solana and ethereum chain",
        longDescription: "A web based wallet which supports multiple wallet for solana and ethereum , with better private key management",
        image: webwallet,
        technologies: ["NextJS","Typescript","Tailwind","ethers"],
        githubUrl: "https://github.com/AshleshPrabhu/web-wallet",
        liveUrl: "https://web-wallet-lime.vercel.app/",
        duration: "1 months",
        team: "Solo project",
        challenges: [
            "Implementing secure private key management",
            "Storing existing wallets",
            "Fetching the wallets using seed phrase"
        ],
        features: [
            "Private key management using Idex DB",
            "Easy creating and deleting wallet",
        ],
        learnings: [
            "Learnt different practices of private key management",
            "Learnt indexdb - crud",
            "Learnt to fetch wallets in both eth and sol using seed phrase"
        ]
    },
    {
        id: "foto-dukaan",
        title: "FotoDukaan ",
        description: "A Freelancing website for photographers and videographers",
        longDescription: "A web based wallet which supports multiple wallet for solana and ethereum , with better private key management",
        image: fotodukaan,
        technologies:  ["React", "JavaScript", "MaterialUI", "Freelance"],
        githubUrl: "#",
        liveUrl: "https://fotodukaan.vercel.app/",
        duration: "3 months",
        team: "2 members",
        challenges: [
            "Implementing admin pannel",
            "Desinging calendar feature using material ui"
        ],
        features: [
            "Admin pannel",
            "Calendar to set available dates  , book dates",
        ],
        learnings: [
            "Learnt to use material ui calendar",
            "Learnt ui ux",
        ]
    },
    {
        id: "dear-driving",
        title: "Dear Driving",
        description: "A Management platform for students , teachers , owner , coordinator of a driving school",
        longDescription: "A Management platform for driving school and its branches which includes student portal , instructor portal , onwer portal, coordinator portal",
        image: deardriving,
        technologies: ["ReactJS", "TypeScript", "Shadcn", "Postgres"],
        githubUrl: "#",
        liveUrl: "https://www.deardriving.com/",
        duration: "5 months",
        team: "3 members",
        challenges: [
            "Implementing dynamic calendar feature",
            "Balanced , managed schedule implementation",
            "Implementing progressive web application"
        ],
        features: [
            "Dynamic calendar feature",
            "Normalized database for users handling",
        ],
        learnings: [
            "Functionality for calendar feature",
            "Advanced Typescript",
            "Impementing progresive web application"
        ]
    },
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
        
        <MobileHeader />
        

        <div className="flex">
            <PortfolioSidebar />
            <div className="flex-1 min-h-screen">
            <PortfolioHeader />
            <main className="p-6">
                
                <Button 
                onClick={() => navigate("/")} 
                variant="ghost" 
                className="mb-6 hover:bg-portfolio-hover"
                >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Portfolio
                </Button>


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

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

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


                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
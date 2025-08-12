import { ProjectCard } from "./ProjectCard";
import aisaas from "@/assets/ai-saas.png"
import tokenmanager from "@/assets/token-manager.png"
import webwallet from "@/assets/web-wallet.png"
import fotodukaan from "@/assets/fotodukaan.png"
import deardriving from "@/assets/deardriving.png"
import ktin from "@/assets/ktin.png"
import tokendapp from "@/assets/tokendapp.png"

export function ProjectGrid() {
    const projects = [
        {
            id: "ktin-react",
            title: "KTIN",
            description: "A website which allows videocalling with random users",
            image: ktin,
            technologies: ["Prisma", "Websockets", "ReactJS", "TypeScript","Tailwind","WebRTC"],
            githubUrl: "https://github.com/AshleshPrabhu/KTIN-REACT",
            liveUrl: "https://ktin-react.vercel.app/"
        },
        {
            id: "ai-saas",
            title: "Ai Saas",
            description: "A Saas built with typescript which uses cloudinary api for image / video transformation, and display code using monaco editor",
            image: aisaas,
            technologies: ["Prisma", "ShadCn", "NextJS", "TypeScript","Tailwind","Razorpay"],
            githubUrl: "https://github.com/AshleshPrabhu/ai-saas",
            liveUrl: "https://ai-saas-pink-chi.vercel.app/"
        },
        {
            id: "token-dapp",
            title: "Token Dashboard",
            description: "A dashboard for managing and visualizing token data on the Ethereum blockchain.",
            image: tokendapp,
            technologies: ["Prisma", "Solidity", "NextJS", "TypeScript","Tailwind","Foundry"],
            githubUrl: "https://github.com/AshleshPrabhu/token-dapp",
            liveUrl: "https://token-dapp-rosy.vercel.app/"
        },
        {
            id: "token-manager",
            title: "token manager",
            description: "A token managing website in solana . Create new tokens using token 22 program easily",
            image: tokenmanager,
            technologies: ["React", "JavaScript", "Web3Js", "Tailwind","IPFS"],
            githubUrl: "https://github.com/AshleshPrabhu/token-manager",
            liveUrl: "https://token-manager-ashy.vercel.app/"
        },
        {
            id: "web-wallet",
            title: "Web Wallet",
            description: "A Web based wallet which supports both solana and ethereum chain",
            image: webwallet,
            technologies: ["NextJS","Typescript","Tailwind","ethers"],
            githubUrl: "https://github.com/AshleshPrabhu/web-wallet",
            liveUrl: "https://web-wallet-lime.vercel.app/"
        },
        {
            id: "foto-dukaan",
            title: "FotoDukaan ",
            description: "A Freelancing website for photographers and videographers",
            image: fotodukaan,
            technologies: ["React", "JavaScript", "MaterialUI", "Freelance"],
            githubUrl: "#",
            liveUrl: "https://fotodukaan.vercel.app/"
        },
        {
            id: "dear-driving",
            title: "Dear Driving",
            description: "A Management platform for students , teachers , owner , coordinator of a driving school",
            image: deardriving,
            technologies: ["ReactJS", "TypeScript", "Shadcn", "Postgres"],
            githubUrl: "#",
            liveUrl: "https://www.deardriving.com/"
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
import aisaas from "@/assets/ai-saas.png";
import tokenmanager from "@/assets/token-manager.png";
import webwallet from "@/assets/web-wallet.png";
import fotodukaan from "@/assets/fotodukaan.png";
import deardriving from "@/assets/deardriving.png";
import ktin from "@/assets/ktin.png";
import refind from "@/assets/refind.png";
import incident from "@/assets/incident-investigator.png";
import hybridragArch from "@/assets/hybridrag-architecture.png";
import quantArch from "@/assets/quantify-architecture.jpg";
import quantBacktest from "@/assets/quantify-backtest.jpg";
import quantPerformance from "@/assets/quantify-performance.jpg";
import quantHome from "@/assets/quantify-home.jpg";
import quantPortfolio from "@/assets/quantify-portfolio.jpg";
import quantAnalysis from "@/assets/quantify-analysis.jpg";
import refindDashboard from "@/assets/refind-dashboard.png";
import refindLost from "@/assets/refind-lost.png";
import refindMatch from "@/assets/refind-match.png";
import refindHeatmap from "@/assets/refind-heatmap.png";
import tokendapp from "@/assets/tokendapp.png";
import sentinel from "@/assets/sentinel.webp";

export const categories = [
    { id: "web", label: "Web Dev" },
    { id: "ai", label: "AI" },
    { id: "web3", label: "Web3" },
    { id: "quant", label: "Quant" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export interface Project {
    id: string;
    title: string;
    description: string;
    longDescription: string;
    image?: string; 
    images?: string[];
    technologies: string[];
    categories: CategoryId[];
    githubUrl?: string;
    liveUrl?: string;
    duration: string;
    team: string;
    challenges: string[];
    features: string[];
    learnings: string[];
}

export const projects: Project[] = [
    {
        id: "incident-investigator",
        title: "Incident Investigator",
        description: "An AI on-call engineer: investigates a broken microservice system, proposes a fix, waits for human approval, applies it and verifies recovery. Benchmarked against a single-agent baseline.",
        longDescription: "A LangGraph multi-agent workflow that gets paged when a simulated microservice system breaks. Parallel investigators use read-only MCP tools to find the root cause, a verifier challenges it, and a proposer picks restart, rollback or escalation. Write actions pause for human approval (graph interrupt plus a single-use approval slip checked by the MCP server), then recovery is verified rather than assumed. The repo also holds the benchmark: a fault injector, 10 scenarios with ground truth, an alert watcher and a scorer.",
        image: incident,
        technologies: ["Python", "LangGraph", "LangChain", "MCP", "FastAPI", "Groq", "PostgreSQL"],
        categories: ["ai"],
        githubUrl: "https://github.com/AshleshPrabhu/incident-investigator-agent",
        duration: "Dec 2026",
        team: "Solo project",
        challenges: [
            "Making write actions safe: approval is enforced in the graph and again in the MCP server",
            "Running a benchmark on free-tier limits: throttling, retry-after waits, resume-safe reports",
            "Separating two simultaneous faults (S10), which neither agent solved",
        ],
        features: [
            "Multi-agent graph beat a ReAct baseline: 9/10 vs 5/10 scenarios, 4/5 vs 3/5 on held-out ones",
            "Rule-based router, parallel investigators and a verifier",
            "Recovery check after every fix; repeating a failed action is blocked",
            "Final report built from graph state, so it cannot claim an action that never ran",
        ],
        learnings: [
            "LangGraph state, subgraphs and human-in-the-loop interrupts",
            "Exposing tools through Custom MCP with approval-gated writes",
            "Evaluating agents with ground truth and a tuned vs held-out split",
        ],
    },
    {
        id: "hybrid-rag",
        title: "HybridRAG",
        description: "Retrieval-augmented Q&A over PDFs: dense + BM25 search, RRF fusion, cross-encoder reranking and cited answers, with a 31-question eval harness.",
        longDescription: "HybridRAG answers questions over a private set of PDFs using only the retrieved passages, with [n] citations. It fuses dense and BM25 retrieval with Reciprocal Rank Fusion, reranks with a cross-encoder, validates citations, and abstains when the answer isn't in the documents. Retrieval modes were compared on a labelled 31-question set.",
        technologies: ["Python", "FastAPI", "Streamlit", "ChromaDB", "sentence-transformers", "BM25", "Groq"],
        categories: ["ai"],
        image: hybridragArch,
        githubUrl: "https://github.com/AshleshPrabhu/Hybrid-Search",
        duration: "Nov 2026",
        team: "Solo project",
        challenges: [
            "Keeping answers grounded: citation validation, one automatic regeneration on failure, explicit abstention",
            "Measuring retrieval honestly: hit@k, MRR, cost and latency across dense, hybrid and reranked configs",
            "Reranking fixed every retrieval failure but made one out-of-scope question get answered, which the eval surfaced",
        ],
        features: [
            "Custom BM25 plus ChromaDB dense search, fused with RRF",
            "Reranking lifted hit@1 from 56% (hybrid) to 80%, and hit@5 from 80% (dense only) to 92%",
            "Streaming answers over server-sent events",
            "Retries with backoff and graceful fallback to raw passages",
        ],
        learnings: [
            "How retrieval quality drives answer quality in RAG",
            "Building an evaluation harness with labelled questions",
            "Prompting for grounded, citation-checked generation",
        ],
    },
    {
        id: "refind",
        title: "ReFind",
        description: "AI-powered campus lost & found that automatically matches lost and found items using image understanding and vector search",
        longDescription: "ReFind is a lost & found platform for campuses. Gemini Vision extracts visual attributes (colour, brand, material) from item photos, text-embedding-004 turns each item into a 768-dimensional vector, and Vertex AI Vector Search matches lost and found items in both directions with ranked confidence scores. Placed 4th at the Google TechSprint hackathon.",
        image: refind,
        images: [refindDashboard, refindLost, refindMatch, refindHeatmap],
        technologies: ["React", "TypeScript", "Firebase", "Gemini Vision", "Vertex AI", "Vector Search", "Cloudinary"],
        categories: ["ai"],
        githubUrl: "https://github.com/AshleshPrabhu/ReFind",
        duration: "Dec 2025 - Jan 2026",
        team: "2 members",
        challenges: [
            "Combining photo analysis and the user's text into one semantic description to embed",
            "Matching automatically in both directions (lost to found and found to lost)",
            "Keeping status in sync across both items once a match is confirmed",
        ],
        features: [
            "Multimodal pipeline: Gemini 2.0 Vision plus semantic embeddings",
            "Bidirectional vector search with ranked confidence scores",
            "Serverless backend on Firebase Cloud Functions and Firestore",
            "Location heatmap of where items are lost, on Google Maps",
        ],
        learnings: [
            "Vector search with Vertex AI (Tree-AH)",
            "Multimodal prompting with Gemini Vision",
            "Event-driven serverless design with Cloud Functions",
        ],
    },
    {
        id: "quantify",
        title: "Quantify",
        description: "Regime-adaptive trading platform: HMM regime detection with a K-S filter, Merton allocation, paper trading and backtest replay",
        longDescription: "Quantify detects market regimes with a 3-state Gaussian HMM on SPY, accepts a regime switch only when a Kolmogorov-Smirnov test confirms the return distribution has really shifted, and routes capital to a regime-specific ETF universe using Merton mean-variance allocation. It ships as a Flask + Streamlit app with paper trading and a cinematic backtest replay.",
        technologies: ["Python", "Flask", "Socket.IO", "Backtrader", "hmmlearn", "Streamlit", "Plotly"],
        categories: ["quant"],
        image: quantArch,
        images: [quantBacktest, quantPerformance, quantHome, quantPortfolio, quantAnalysis],
        githubUrl: "https://github.com/AshleshPrabhu/quantify",
        duration: "Jan 2026 - Apr 2026",
        team: "Solo project",
        challenges: [
            "Raw HMM regime switches are noisy and cause whipsawing, so every switch is gated by a K-S test, a confidence threshold and a minimum holding period",
            "Walk-forward retraining without leaking future data",
            "Covariance estimates that stay stable enough to optimise on (shrinkage)",
        ],
        features: [
            "Backtest 2015-2024: CAGR 10.41%, Sharpe 0.99, max drawdown 19.96% over 136 trades",
            "Regime routing across 9 ETFs: cash in bear, defensive hedges in sideways, risk-on in bull",
            "Merton allocation with EWMA returns, shrunk covariance and regime-scaled risk aversion",
            "JSON-backed paper trading and Plotly dashboards from daily backtest snapshots",
            "Backtests streamed live over Socket.IO",
        ],
        learnings: [
            "Hidden Markov models and statistical regime validation",
            "Portfolio construction with the Merton framework",
            "Backtesting with realistic commission and slippage in Backtrader",
        ],
    },
    {
        id: "ktin-react",
        title: "KTIN",
        description: "A website that allows video calls with random users.",
        longDescription: "KTIN is a peer-to-peer platform for low-latency video calls and real-time messaging with random users. The WebRTC signaling layer (SDP offer/answer, ICE candidate exchange, peer lifecycle) is built from scratch over a custom WebSocket server, with no third-party SDK.",
        image: ktin,
        technologies: ["Prisma", "WebSockets", "React", "TypeScript", "Tailwind", "WebRTC"],
        categories: ["web"],
        githubUrl: "https://github.com/AshleshPrabhu/KTIN-REACT",
        liveUrl: "https://ktin-react.vercel.app/",
        duration: "1 month",
        team: "Solo project",
        challenges: [
            "Implementing SDP offer/answer negotiation and ICE exchange",
            "Managing connection state and peer lifecycle over WebSockets",
        ],
        features: [
            "Random peer-to-peer video calls",
            "Real-time messaging",
            "Native WebRTC stack, no third-party SDK",
        ],
        learnings: [
            "Gained experience with WebRTC",
            "Improved React skills",
        ],
    },
    {
        id: "sentinel",
        title: "Sentinel",
        description: "A team-built Web3 × AI shopping agent with on-chain payment mandates on Base Sepolia.",
        longDescription: "Sentinel lets an AI agent source and negotiate purchases while smart contracts enforce the payment mandate. I mainly worked on the Web3 side and also contributed to the AI work.",
        image: sentinel,
        technologies: ["Next.js", "TypeScript", "Solidity", "Base Sepolia", "Gemini", "A2A", "Redis"],
        categories: ["web3", "ai"],
        githubUrl: "https://github.com/APpajiDheeraj/Sentinel",
        liveUrl: "https://sentinel-rouge-delta.vercel.app",
        duration: "Hackathon project",
        team: "Team project",
        challenges: [
            "Enforcing the mandate's budget, vendor, payment-count, and expiry limits in the smart contract",
            "Keeping AI-proposed payments subject to contract checks and owner approval",
            "Detecting when an offer requests payment to a wallet different from the vendor's registered wallet",
        ],
        features: [
            "Smart-contract escrow mandates on Base Sepolia",
            "AI agents that search vendors, negotiate offers, and rank choices",
            "Payment approval from the web dashboard or Slack",
            "Web3 contribution focused on contracts and payment enforcement, alongside AI work",
        ],
        learnings: [
            "Building payment mandates enforced on-chain",
            "Connecting AI-assisted purchase flows to smart-contract payment controls",
        ],
    },
    {
        id: "ai-saas",
        title: "AI SaaS",
        description: "A SaaS built with TypeScript that uses the Cloudinary API for image and video transformations, and displays code with the Monaco Editor.",
        longDescription: "A SaaS built with TypeScript that uses the Cloudinary API for image and video transformations, and displays code with the Monaco Editor.",
        image: aisaas,
        technologies: ["Prisma", "Shadcn", "Next.js", "TypeScript", "Tailwind", "Razorpay"],
        categories: ["ai"],
        githubUrl: "https://github.com/AshleshPrabhu/ai-saas",
        liveUrl: "https://ai-saas-pink-chi.vercel.app/",
        duration: "15 days",
        team: "Solo project",
        challenges: [
            "Implementing efficient code display",
            "Creating starter code for each api",
        ],
        features: [
            "Code display for the feature using Monaco",
            "Dashboard feature for premium user",
            "Lightweight and performant",
        ],
        learnings: [
            "Learned Razorpay integration",
            "Learned Monaco integration",
            "Gained experience with UI",
        ],
    },
    {
        id: "token-dapp",
        title: "Token Dashboard",
        description: "A dashboard for managing and visualizing token data on the Ethereum blockchain.",
        longDescription: "Token Dashboard is a comprehensive platform for users to manage their token assets on the Ethereum blockchain. It provides real-time data visualization and analytics tools (mint, burn, transfer, balance, and transaction history).",
        image: tokendapp,
        technologies: ["Prisma", "Solidity", "Next.js", "TypeScript", "Tailwind", "Foundry"],
        categories: ["web3"],
        githubUrl: "https://github.com/AshleshPrabhu/token-dapp",
        liveUrl: "https://token-dapp-rosy.vercel.app/",
        duration: "1 month",
        team: "Solo project",
        challenges: [
            "Implementing real-time data updates",
            "Ensuring data accuracy and security",
        ],
        features: [
            "Token balance visualization",
            "Transaction history tracking",
            "User-friendly dashboard",
        ],
        learnings: [
            "Gained experience with Ethereum smart contracts and frontend using wagmi, ethers",
            "Learned about blockchain data structures",
        ],
    },
    {
        id: "token-manager",
        title: "Token Manager",
        description: "A token management website on Solana. Create new tokens using the Token-2022 program easily.",
        longDescription: "Token Manager is a website that lets you create tokens with metadata using the Solana Token-2022 program. It also lets you check all your tokens.",
        image: tokenmanager,
        technologies: ["React", "JavaScript", "Web3.js", "Tailwind", "IPFS"],
        categories: ["web3"],
        githubUrl: "https://github.com/AshleshPrabhu/token-manager",
        liveUrl: "https://token-manager-ashy.vercel.app/",
        duration: "20 days",
        team: "Solo project",
        challenges: [
            "Using Solana Web3.js in React",
            "Creating the IPFS hash after storing data on the blockchain",
        ],
        features: [
            "Storage of metadata using pinata",
            "Display of all token present in wallet",
            "Send token/sol",
        ],
        learnings: [
            "Solana frontend using Solana Web3.js",
            "Fetching metadata from tokens",
            "IPFS working",
        ],
    },
    {
        id: "web-wallet",
        title: "Web Wallet",
        description: "A web-based wallet that supports both Solana and Ethereum.",
        longDescription: "A web-based wallet that supports multiple wallets for Solana and Ethereum, with improved private key management.",
        image: webwallet,
        technologies: ["Next.js", "TypeScript", "Tailwind", "ethers"],
        categories: ["web3"],
        githubUrl: "https://github.com/AshleshPrabhu/web-wallet",
        liveUrl: "https://web-wallet-lime.vercel.app/",
        duration: "1 month",
        team: "Solo project",
        challenges: [
            "Implementing secure private key management",
            "Storing existing wallets",
            "Fetching the wallets using seed phrase",
        ],
        features: [
            "Private key management using IndexedDB",
            "Easy creating and deleting wallet",
        ],
        learnings: [
            "Learned different practices for private key management",
            "Learned IndexedDB CRUD",
            "Learned to fetch wallets on both Ethereum and Solana using a seed phrase",
        ],
    },
    {
        id: "foto-dukaan",
        title: "FotoDukaan",
        description: "A Freelancing website for photographers and videographers",
        longDescription: "A freelancing marketplace for photographers and videographers, with an admin dashboard for 50+ freelancers and a calendar-based booking system with conflict detection and availability locking.",
        image: fotodukaan,
        technologies: ["React", "JavaScript", "Material UI", "Freelance"],
        categories: ["web"],
        githubUrl: "#",
        liveUrl: "https://fotodukaan.vercel.app/",
        duration: "3 months",
        team: "2 members",
        challenges: [
            "Building the admin panel",
            "Designing the calendar feature with Material UI",
        ],
        features: [
            "Admin dashboard for 50+ freelancers",
            "Calendar scheduling with conflict detection and availability locking",
        ],
        learnings: [
            "Learned to use the Material UI calendar",
            "Learned UI/UX",
        ],
    },
    {
        id: "dear-driving",
        title: "Dear Driving",
        description: "A Management platform for students , teachers , owner , coordinator of a driving school",
        longDescription: "A Management platform for driving school and its branches which includes student portal , instructor portal , owner portal, coordinator portal",
        image: deardriving,
        technologies: ["React", "TypeScript", "Shadcn", "PostgreSQL"],
        categories: ["web"],
        githubUrl: "#",
        liveUrl: "https://www.deardriving.com/",
        duration: "5 months",
        team: "3 members",
        challenges: [
            "Implementing dynamic calendar feature",
            "Balanced , managed schedule implementation",
            "Implementing a progressive web application",
        ],
        features: [
            "Dynamic calendar feature",
            "Normalized database for users handling",
        ],
        learnings: [
            "Functionality for calendar feature",
            "Advanced TypeScript",
            "Implementing a progressive web application",
        ],
    },
];

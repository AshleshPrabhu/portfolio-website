import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { SiteLayout } from "@/components/SiteLayout";
import Index from "./pages/Index";
import Work from "./pages/Work";
import ProjectDetail from "./pages/ProjectDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
    <QueryClientProvider client={queryClient}>
        <TooltipProvider>
            <Toaster />
            <Sonner />
            <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
                <BrowserRouter>
                    <Routes>
                        <Route element={<SiteLayout><Outlet /></SiteLayout>}>
                            <Route path="/" element={<Index />} />
                            <Route path="/work" element={<Work />} />
                            <Route path="/project/:id" element={<ProjectDetail />} />
                            <Route path="/experience" element={<Navigate to="/#experience" replace />} />
                            <Route path="/achievements" element={<Navigate to="/#wins" replace />} />
                            <Route path="*" element={<NotFound />} />
                        </Route>
                    </Routes>
                </BrowserRouter>
            </ThemeProvider>
        </TooltipProvider>
    </QueryClientProvider>
);

export default App;

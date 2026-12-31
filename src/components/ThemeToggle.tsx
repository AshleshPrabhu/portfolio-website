import { useLayoutEffect, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

type TransitionDocument = Document & {
    startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

type Pose = "idle" | "dash" | "slash";
type Phase = "perched" | "prepare" | "dash" | "slash" | "returning";
type Position = { left: number; top: number };

const wait = (milliseconds: number) => new Promise<void>((resolve) => window.setTimeout(resolve, milliseconds));

export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    const [animating, setAnimating] = useState(false);
    const [pose, setPose] = useState<Pose>("idle");
    const [phase, setPhase] = useState<Phase>("perched");
    const [position, setPosition] = useState<Position>({ left: -1000, top: -1000 });
    const buttonRef = useRef<HTMLButtonElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);
    const isDark = (resolvedTheme ?? "dark") === "dark";
    const nextTheme = isDark ? "light" : "dark";

    const getPerch = (): Position => {
        const button = buttonRef.current;
        const nav = button?.closest(".site-nav");
        if (!button || !nav) return { left: 0, top: 0 };
        const buttonRect = button.getBoundingClientRect();
        const navRect = nav.getBoundingClientRect();
        const mobile = window.matchMedia("(max-width: 760px)").matches;
        return {
            left: buttonRect.left - (mobile ? 34 : 46),
            top: navRect.top + 2,
        };
    };

    useLayoutEffect(() => {
        const updatePerch = () => {
            if (phase === "perched") setPosition(getPerch());
        };
        updatePerch();
        window.addEventListener("resize", updatePerch);
        window.addEventListener("scroll", updatePerch, { passive: true });
        return () => {
            window.removeEventListener("resize", updatePerch);
            window.removeEventListener("scroll", updatePerch);
        };
    }, [phase]);

    const toggleTheme = async () => {
        if (animating) return;

        const documentWithTransition = document as TransitionDocument;
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!documentWithTransition.startViewTransition || prefersReducedMotion) {
            setTheme(nextTheme);
            return;
        }

        const button = buttonRef.current;
        const nav = button?.closest(".site-nav");
        if (!button || !nav || !overlayRef.current) {
            throw new Error("Could not find the theme toggle or ninja overlay for the theme transition.");
        }
        flushSync(() => {
            setAnimating(true);
            setPhase("prepare");
            setPosition({ left: -120, top: Math.max(0, window.innerHeight - 150) });
            setPose("dash");
        });
        overlayRef.current.getBoundingClientRect();
        const buttonRect = button.getBoundingClientRect();
        const navRect = nav.getBoundingClientRect();
        setPhase("dash");
        setPosition({ left: buttonRect.left - 82, top: Math.max(2, navRect.top - 8) });

        await wait(260);
        flushSync(() => {
            setPose("slash");
            setPhase("slash");
        });

        try {
            const transition = documentWithTransition.startViewTransition(() => {
                flushSync(() => setTheme(nextTheme));
                if (!document.documentElement.classList.contains(nextTheme)) {
                    throw new Error(`next-themes did not apply the ${nextTheme} theme before the view transition.`);
                }
            });
            await transition.finished;
        } finally {
            setPose("dash");
            setPhase("returning");
            setPosition(getPerch());
            await wait(100);
            setPose("idle");
            setPhase("perched");
            setAnimating(false);
        }
    };

    return (
        <>
            <div className="theme-control">
                <button
                    ref={buttonRef}
                    type="button"
                    onClick={() => void toggleTheme()}
                    disabled={animating}
                    aria-label={`Switch to ${nextTheme} theme`}
                    aria-pressed={!isDark}
                    className="theme-toggle"
                >
                    {isDark ? <Sun size={16} /> : <Moon size={16} />}
                </button>
            </div>
            {createPortal(
                <>
                    <div
                        ref={overlayRef}
                        className={`ninja-overlay${phase === "prepare" ? " ninja-no-transition" : ""}${phase === "returning" ? " ninja-returning" : ""}`}
                        aria-hidden="true"
                        style={{ left: position.left, top: position.top }}
                    >
                        <img
                            src={`/scene/ninja-${pose}.webp`}
                            alt=""
                            className={`ninja-sprite ninja-${pose}`}
                        />
                    </div>
                    {phase === "slash" && (
                        <svg className="ninja-blade" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                            <line x1="0" y1="80" x2="100" y2="20" />
                        </svg>
                    )}
                </>,
                document.body,
            )}
        </>
    );
}

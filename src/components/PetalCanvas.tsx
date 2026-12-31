import { useEffect, useRef } from "react";

interface Petal {
    x: number;
    y: number;
    speed: number;
    drift: number;
    size: number;
    rotation: number;
    spin: number;
}

export function PetalCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d");
        if (!canvas || !context) return;

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let frame = 0;
        let petals: Petal[] = [];
        let width = 0;
        let height = 0;

        const resize = () => {
            const ratio = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width * ratio;
            canvas.height = height * ratio;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            context.setTransform(ratio, 0, 0, ratio, 0, 0);
            petals = Array.from({ length: 32 }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                speed: 0.35 + Math.random() * 0.7,
                drift: (Math.random() - 0.5) * 0.55,
                size: 3 + Math.random() * 4,
                rotation: Math.random() * Math.PI,
                spin: (Math.random() - 0.5) * 0.025,
            }));
        };

        const draw = () => {
            if (document.hidden || reducedMotion.matches) return;
            context.clearRect(0, 0, width, height);
            context.fillStyle = "rgba(224, 146, 161, 0.52)";
            for (const petal of petals) {
                petal.y += petal.speed;
                petal.x += Math.sin(petal.y / 54) * 0.35 + petal.drift;
                petal.rotation += petal.spin;
                if (petal.y > height + 12) {
                    petal.y = -12;
                    petal.x = Math.random() * width;
                }
                context.save();
                context.translate(petal.x, petal.y);
                context.rotate(petal.rotation);
                context.beginPath();
                context.ellipse(0, 0, petal.size * 0.62, petal.size, 0, 0, Math.PI * 2);
                context.fill();
                context.restore();
            }
            frame = window.requestAnimationFrame(draw);
        };

        const start = () => {
            window.cancelAnimationFrame(frame);
            if (!document.hidden && !reducedMotion.matches) frame = window.requestAnimationFrame(draw);
        };
        resize();
        start();
        window.addEventListener("resize", resize);
        document.addEventListener("visibilitychange", start);
        reducedMotion.addEventListener("change", start);
        return () => {
            window.cancelAnimationFrame(frame);
            window.removeEventListener("resize", resize);
            document.removeEventListener("visibilitychange", start);
            reducedMotion.removeEventListener("change", start);
        };
    }, []);

    return <canvas ref={canvasRef} aria-hidden="true" className="petal-canvas" />;
}

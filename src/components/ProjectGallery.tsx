import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function ProjectGallery({ images, title }: { images: string[]; title: string }) {
    const [i, setI] = useState(0);
    const n = images.length;
    const go = useCallback((d: number) => setI((cur) => (cur + d + n) % n), [n]);

    useEffect(() => {
        if (n < 2) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") go(-1);
            if (e.key === "ArrowRight") go(1);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [go, n]);

    return (
        <div>
            <div className="project-gallery-frame relative aspect-video overflow-hidden border border-portfolio-border">
                <img
                    src={images[i]}
                    alt={`${title} screenshot ${i + 1}`}
                    className="project-gallery-image"
                    onLoad={(event) => {
                        const image = event.currentTarget;
                        const frame = image.parentElement;
                        if (!frame) return;
                        image.style.setProperty(
                            "--image-overflow",
                            `${Math.max(0, image.getBoundingClientRect().height - frame.clientHeight)}px`,
                        );
                    }}
                />
                {n > 1 && (
                    <>
                        <button
                            onClick={() => go(-1)}
                            aria-label="Previous image"
                            className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-portfolio-bg/80 hover:bg-portfolio-accent hover:text-portfolio-bg transition-colors"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => go(1)}
                            aria-label="Next image"
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-portfolio-bg/80 hover:bg-portfolio-accent hover:text-portfolio-bg transition-colors"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                        <span className="absolute bottom-3 right-3 font-mono text-[11px] px-1.5 py-0.5 bg-portfolio-bg/85">
                            {i + 1} / {n}
                        </span>
                    </>
                )}
            </div>
            {n > 1 && (
                <div className="flex gap-2 mt-2 overflow-x-auto">
                    {images.map((src, idx) => (
                        <button
                            key={src}
                            onClick={() => setI(idx)}
                            aria-label={`Show image ${idx + 1}`}
                            className={`shrink-0 w-24 aspect-video overflow-hidden border transition-colors ${
                                idx === i ? "border-portfolio-accent" : "border-portfolio-border opacity-60 hover:opacity-100"
                            }`}
                        >
                            <img src={src} alt="" className="w-full h-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

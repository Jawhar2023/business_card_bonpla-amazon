import { useRef, useState, useEffect, useCallback } from "react";
import logo from "@/assets/bennani-optic-logo.png";

interface ParallaxLogoProps {
  /** Softer neutrals for light “optic” card (matches printed logo). */
  variant?: "tech" | "brand";
}

const ParallaxLogo = ({ variant = "tech" }: ParallaxLogoProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = useCallback((clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const x = ((clientX - cx) / (rect.width / 2)) * 15;
    const y = ((clientY - cy) / (rect.height / 2)) * -15;
    setTilt({ x: Math.max(-15, Math.min(15, x)), y: Math.max(-15, Math.min(15, y)) });
  }, []);

  useEffect(() => {
    const onMouse = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY);
    };
    window.addEventListener("mousemove", onMouse);
    window.addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("touchmove", onTouch);
    };
  }, [handleMove]);

  const isBrand = variant === "brand";

  return (
    <div ref={containerRef} className="relative flex items-center justify-center" style={{ perspective: "600px" }}>
      <div
        className={
          isBrand
            ? "absolute w-36 h-36 rounded-full border border-neutral-200/90"
            : "absolute w-36 h-36 rounded-full border border-primary/20"
        }
        style={{ animation: "orbit-ring 8s linear infinite" }}
      >
        {[0, 90, 180, 270].map((deg) => (
          <div
            key={deg}
            className={isBrand ? "absolute h-1.5 w-1.5 rounded-full bg-neutral-300" : "absolute h-1.5 w-1.5 rounded-full bg-primary"}
            style={{
              top: "50%",
              left: "50%",
              transform: `rotate(${deg}deg) translateX(72px) translateY(-50%)`,
              boxShadow: isBrand ? "none" : "var(--glow-cyan)",
              animation: "orbit-pulse 2s ease-in-out infinite",
              animationDelay: `${deg * 5}ms`,
            }}
          />
        ))}
      </div>

      <div
        className="relative z-[1] h-[72px] w-[min(100%,220px)] overflow-hidden rounded-2xl bg-white px-2 py-1.5 will-change-transform"
        style={{
          transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
          transition: "transform 0.1s ease-out",
          boxShadow: isBrand
            ? "0 12px 40px -12px rgb(0 0 0 / 0.12), 0 0 0 1px rgb(0 0 0 / 0.06)"
            : "var(--glow-cyan)",
        }}
      >
        <img src={logo} alt="Bennani Optic" className="h-full w-full object-contain object-center" />
        {!isBrand && (
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
            style={{
              background: "linear-gradient(135deg, hsl(187 100% 50% / 0.5), transparent 50%, hsl(263 84% 58% / 0.5))",
              backgroundSize: "200% 200%",
              animation: "holo-shift 4s ease-in-out infinite",
            }}
          />
        )}
        {isBrand && (
          <div
            className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-[0.04]"
            style={{
              background: "radial-gradient(circle at 100% 0%, hsl(22 90% 82%) 0%, transparent 55%)",
            }}
          />
        )}
      </div>
    </div>
  );
};

export default ParallaxLogo;

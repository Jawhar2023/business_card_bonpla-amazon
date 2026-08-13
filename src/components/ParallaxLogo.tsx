import { useRef, useState, useEffect, useCallback } from "react";
import logo from "@/assets/bonplanamazon-logo.png";

interface ParallaxLogoProps {
  /** Soft brand neutrals for the light digital card. */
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
            ? "absolute h-40 w-40 rounded-full border border-[#FF9900]/35"
            : "absolute h-36 w-36 rounded-full border border-primary/20"
        }
        style={{ animation: "orbit-ring 8s linear infinite" }}
      >
        {[0, 90, 180, 270].map((deg) => (
          <div
            key={deg}
            className={isBrand ? "absolute h-1.5 w-1.5 rounded-full bg-[#FF9900]" : "absolute h-1.5 w-1.5 rounded-full bg-primary"}
            style={{
              top: "50%",
              left: "50%",
              transform: `rotate(${deg}deg) translateX(80px) translateY(-50%)`,
              boxShadow: isBrand ? "0 0 8px hsl(36 100% 50% / 0.45)" : "var(--glow-cyan)",
              animation: "orbit-pulse 2s ease-in-out infinite",
              animationDelay: `${deg * 5}ms`,
            }}
          />
        ))}
      </div>

      <div
        className="relative z-[1] h-[96px] w-[min(100%,200px)] overflow-hidden rounded-2xl bg-white px-2 py-1.5 will-change-transform"
        style={{
          transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
          transition: "transform 0.1s ease-out",
          boxShadow: isBrand
            ? "0 12px 40px -12px rgb(27 42 74 / 0.18), 0 0 0 1px rgb(27 42 74 / 0.08)"
            : "var(--glow-cyan)",
        }}
      >
        <img src={logo} alt="BonPlanAmazon.tn" className="h-full w-full object-contain object-center" />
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
              background: "radial-gradient(circle at 100% 0%, hsl(36 100% 70%) 0%, transparent 55%)",
            }}
          />
        )}
      </div>
    </div>
  );
};

export default ParallaxLogo;

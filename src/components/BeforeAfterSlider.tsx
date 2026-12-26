import { useState, useCallback } from "react";
import { ChevronsLeftRight } from "lucide-react";

type Props = { before: string; after: string; alt: string };

export default function BeforeAfterSlider({ before, after, alt }: Props) {
  const [position, setPosition] = useState(50);
  const trackRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    const move = (clientX: number) => {
      const rect = node.getBoundingClientRect();
      const percent = ((clientX - rect.left) / rect.width) * 100;
      setPosition(Math.min(100, Math.max(0, percent)));
    };
    const onMouse = (event: MouseEvent) => move(event.clientX);
    const onTouch = (event: TouchEvent) => move(event.touches[0].clientX);
    const down = () => {
      node.setPointerCapture?.(0 as unknown as PointerEvent["pointerId"]);
      window.addEventListener("mousemove", onMouse);
      window.addEventListener("mouseup", up);
      window.addEventListener("touchmove", onTouch);
      window.addEventListener("touchend", up);
    };
    const up = () => {
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", up);
    };
    node.addEventListener("mousedown", down);
    node.addEventListener("touchstart", onTouch, { passive: true });
  }, []);

  return (
    <div
      className="before-after"
      ref={trackRef}
      role="slider"
      aria-label={`Suwak przed i po — ${alt}`}
      aria-valuenow={Math.round(position)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") setPosition((p) => Math.max(0, p - 5));
        if (event.key === "ArrowRight") setPosition((p) => Math.min(100, p + 5));
      }}
    >
      <img src={after} alt={`Po — ${alt}`} loading="lazy" className="ba-img" draggable={false} />
      <div className="ba-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <img
          src={before}
          alt={`Przed — ${alt}`}
          loading="lazy"
          className="ba-img"
          draggable={false}
        />
      </div>
      <span className="ba-label ba-label-before">PRZED</span>
      <span className="ba-label ba-label-after">PO</span>
      <div className="ba-handle" style={{ left: `${position}%` }}>
        <ChevronsLeftRight size={20} />
      </div>
    </div>
  );
}

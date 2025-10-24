import { useEffect, useState, useRef } from "react";

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trailingPosition, setTrailingPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const targetRef = useRef({ x: 0, y: 0 });
  const trailingRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    // Lerp animation for trailing circle
    let animationFrameId: number;
    const animateTrailing = () => {
      const lerp = 0.3; // Increased from typical 0.1 for faster following
      trailingRef.current.x += (targetRef.current.x - trailingRef.current.x) * lerp;
      trailingRef.current.y += (targetRef.current.y - trailingRef.current.y) * lerp;
      
      setTrailingPosition({
        x: trailingRef.current.x,
        y: trailingRef.current.y,
      });
      
      animationFrameId = requestAnimationFrame(animateTrailing);
    };

    window.addEventListener("mousemove", updatePosition);
    window.addEventListener("mouseover", handleMouseOver);
    animationFrameId = requestAnimationFrame(animateTrailing);

    return () => {
      window.removeEventListener("mousemove", updatePosition);
      window.removeEventListener("mouseover", handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Main cursor dot */}
      <div
        className="fixed pointer-events-none z-[9999] mix-blend-difference"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div
          className={`rounded-full bg-primary-glow transition-all duration-200 ${
            isHovering ? "w-12 h-12 opacity-30" : "w-3 h-3 opacity-80"
          }`}
          style={{
            boxShadow: isHovering
              ? "0 0 30px hsl(var(--primary-glow) / 0.8)"
              : "0 0 15px hsl(var(--primary-glow) / 0.5)",
          }}
        />
      </div>
      {/* Trailing cursor ring */}
      <div
        className="fixed pointer-events-none z-[9998] mix-blend-difference"
        style={{
          left: `${trailingPosition.x}px`,
          top: `${trailingPosition.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div
          className={`rounded-full border border-accent-glow transition-all duration-200 ${
            isHovering ? "w-16 h-16 opacity-50" : "w-8 h-8 opacity-30"
          }`}
        />
      </div>
    </>
  );
};

export default CustomCursor;

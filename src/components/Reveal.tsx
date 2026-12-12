import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

// Eases content in the first time it scrolls into view. The server-rendered markup is
// always visible; only elements that start below the fold are hidden after mount, so the
// page stays readable without JavaScript and nothing flashes on load.
export function Reveal({
  as = "div",
  delay = 0,
  className,
  children,
}: {
  as?: "div" | "li" | "p";
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const Tag: ElementType = as;
  const ref = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (typeof window.matchMedia === "function") {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    }
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setHidden(true);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setHidden(false);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style: CSSProperties | undefined = delay ? { transitionDelay: `${delay}ms` } : undefined;

  return (
    <Tag
      ref={(el: HTMLElement | null) => {
        ref.current = el;
      }}
      data-hidden={hidden ? "true" : undefined}
      style={style}
      className={`transition-[opacity,transform] duration-700 ease-out data-[hidden=true]:translate-y-6 data-[hidden=true]:opacity-0 motion-reduce:transition-none ${className ?? ""}`}
    >
      {children}
    </Tag>
  );
}

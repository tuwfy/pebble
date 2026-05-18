"use client";

import { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "header" | "li";
  delay?: number;
};

export function Reveal({ children, className = "", as = "div", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const finalClass = `reveal ${visible ? "reveal-in" : ""} ${className}`.trim();
  const style = delay ? { transitionDelay: `${delay}ms` } : undefined;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const refProp = ref as React.RefObject<any>;

  switch (as) {
    case "section":
      return (
        <section ref={refProp} className={finalClass} style={style}>
          {children}
        </section>
      );
    case "article":
      return (
        <article ref={refProp} className={finalClass} style={style}>
          {children}
        </article>
      );
    case "header":
      return (
        <header ref={refProp} className={finalClass} style={style}>
          {children}
        </header>
      );
    case "li":
      return (
        <li ref={refProp} className={finalClass} style={style}>
          {children}
        </li>
      );
    default:
      return (
        <div ref={refProp} className={finalClass} style={style}>
          {children}
        </div>
      );
  }
}

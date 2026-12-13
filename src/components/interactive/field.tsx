"use client";

import { useEffect, useRef, type ReactNode } from "react";

function usePointerField() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const enabled = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let point: { x: number; y: number } | null = null;

    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      point = null;
      node?.removeAttribute("data-tracking");
      // Retain the last light position while opacity fades.
      node?.style.removeProperty("--dx");
      node?.style.removeProperty("--dy");
    }

    function draw() {
      frame = 0;
      if (!node || !point) return;
      const box = node.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (point.x - box.left) / box.width));
      const y = Math.max(0, Math.min(1, (point.y - box.top) / box.height));
      node.style.setProperty("--x", x * 100 + "%");
      node.style.setProperty("--y", y * 100 + "%");
      node.style.setProperty("--dx", String(x * 2 - 1));
      node.style.setProperty("--dy", String(y * 2 - 1));
      node.dataset.tracking = "true";
    }

    function move(event: PointerEvent) {
      if (!enabled.matches || event.pointerType === "touch") return;
      point = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(draw);
    }

    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", reset);
    node.addEventListener("pointercancel", reset);
    enabled.addEventListener("change", reset);
    return () => {
      reset();
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", reset);
      node.removeEventListener("pointercancel", reset);
      enabled.removeEventListener("change", reset);
    };
  }, []);
  return ref;
}

type WrapperProps = { children: ReactNode; className?: string };

export function Field({ children, className = "" }: WrapperProps) {
  const ref = usePointerField();
  return <div ref={ref} className={`field ${className}`}>{children}</div>;
}

export function Reveal({ children, className }: WrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.classList.add("revealed");
      observer.disconnect();
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}

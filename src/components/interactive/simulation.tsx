"use client";

import { useState, type ReactNode } from "react";
import { Play, RotateCcw } from "lucide-react";

export function Simulation({ kind, label, children }: {
  kind: string;
  label: string;
  children: ReactNode;
}) {
  const [active, setActive] = useState(false);
  const Icon = active ? RotateCcw : Play;
  return (
    <button type="button" className={`simulation ${kind}`}
      aria-pressed={active}
      onClick={() => setActive(!active)}>
      {children}
      <span className="inline-flex items-center gap-2 font-mono text-xs">
        <Icon aria-hidden size={13} />{active ? "Reset" : "Simulate"} {label}
      </span>
    </button>
  );
}

"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { links } from "./links";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <nav aria-label="Main" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <button
        ref={toggle}
        className="grid size-11 cursor-pointer place-items-center md:hidden"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="main-links"
        onClick={() => setOpen(!open)}
      >
        {open ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>
      <div id="main-links" className={`main-links ${open ? "flex" : "hidden"} md:flex`}>
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined}
            className={href === "/contact" ? "contact-link" : "section-link"}
            onClick={() => setOpen(false)}
          >
            {label}{href === "/contact" && <ArrowUpRight aria-hidden size={17} />}
          </Link>
        ))}
      </div>
    </nav>
  );
}

"use client";

import { useState } from "react";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  async function copy() {
    setMessage("");
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email address copied.");
    } catch {
      setMessage("Copy unavailable. Select the email address to copy it manually.");
    }
  }
  return (
    <div>
      <Button variant="outline" onClick={copy} className="action cursor-pointer">
        <Copy size={16} aria-hidden /> Copy email
      </Button>
      <p role="status" className="mt-2 min-h-6 text-sm text-primary">{message}</p>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/Button";

/** Copies the address and says so for a moment. */
export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // No clipboard access: the address next to the button can be selected.
    }
  }

  return (
    <div className="flex flex-col lg:items-start">
      <Button variant="secondary" onClick={copy} className="w-full lg:w-auto">
        {copied ? "Copied" : "Copy email"}
      </Button>
      {/* Tells screen readers that the address was copied. */}
      <span role="status" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </div>
  );
}

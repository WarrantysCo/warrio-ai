"use client";

import { useState, type ReactNode } from "react";

// A form button that can only be pressed once. After the first press it turns
// grey and shows a "working" label, so a slow send can't be started again by
// tapping a second time (see app/lib/adminOnce.ts for the server-side guard).
export function SubmitOnceButton({
  children,
  pendingLabel,
  className,
  disabled,
}: {
  children: ReactNode;
  pendingLabel: string;
  className?: string;
  disabled?: boolean;
}) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      type="submit"
      disabled={disabled}
      aria-disabled={pressed}
      onClick={(event) => {
        if (pressed) {
          event.preventDefault();
          return;
        }
        setPressed(true);
      }}
      className={`${className ?? ""} ${pressed ? "cursor-wait opacity-60" : ""}`}
    >
      {pressed ? pendingLabel : children}
    </button>
  );
}

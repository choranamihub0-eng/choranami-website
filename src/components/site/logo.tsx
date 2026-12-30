import { useState } from "react";

interface LogoProps {
  className?: string;
  fallbackClassName?: string;
  theme?: "light" | "dark";
}

export function Logo({ className, fallbackClassName, theme = "light" }: LogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`font-heading text-2xl font-semibold tracking-tight ${
          theme === "dark" ? "text-warm-ivory" : "text-cocoa"
        } ${fallbackClassName ?? ""}`}
      >
        ChoraNami
      </span>
    );
  }

  return (
    <img
      src="/choranami-logo.png"
      alt="ChoraNami"
      className={`h-10 w-auto object-contain ${className ?? ""}`}
      onError={() => setFailed(true)}
    />
  );
}

import { useState } from "react";

interface LogoProps {
  className?: string;
  fallbackClassName?: string;
  theme?: "light" | "dark";
}

export function Logo({ className, fallbackClassName, theme = "light" }: LogoProps) {
  const [failed, setFailed] = useState(false);

  const src = theme === "dark" ? "/choranami-logo-light.png" : "/choranami-logo.png";

  if (failed) {
    return (
      <span
        className={`font-heading font-semibold tracking-tight ${
          theme === "dark" ? "text-warm-ivory" : "text-cocoa"
        } ${fallbackClassName ?? "text-2xl"}`}
      >
        ChoraNami
      </span>
    );
  }

  return (
    <img
      src={src}
      alt="ChoraNami"
      className={`h-auto w-auto object-contain ${className ?? "h-10"}`}
      onError={() => setFailed(true)}
    />
  );
}

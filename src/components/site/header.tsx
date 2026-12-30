import { Link, useRouterState } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Clubs", to: "/clubs" },
  { label: "ChoraNami Made", to: "/choranami-made" },
  { label: "ChoraNami Studio", to: "/choranami-studio" },
  { label: "Learning Hub", to: "/learning-hub" },
  { label: "Hackathons", to: "/hackathons" },
  { label: "Contact", to: "/contact" },
];

const LOGO_URL = "/__l5e/assets-v1/c8209ed8-3c7a-4181-96e7-41f73226b982/choranami-logo.jpg";

function BrandLogo() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <Link to="/" className="flex items-center gap-2">
      {imgFailed ? (
        <span className="font-heading text-xl font-semibold tracking-tight text-primary">
          ChoraNami
        </span>
      ) : (
        <img
          src={LOGO_URL}
          alt="ChoraNami"
          className="h-10 w-auto object-contain"
          onError={() => setImgFailed(true)}
        />
      )}
    </Link>
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <BrandLogo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active = currentPath === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-accent text-accent-foreground"
                    : "text-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop contact CTAs */}
        <div className="hidden items-center gap-2 md:flex">
          <Button asChild variant="outline" size="sm">
            <a href="mailto:choranamihub0@gmail.com">Email</a>
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90"
          >
            <a href="https://wa.me/254713268806" target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </Button>
        </div>

        {/* Mobile nav */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 bg-background">
            <div className="flex flex-col gap-4 pt-6">
              <BrandLogo />
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-2 py-2 text-base font-medium ${
                    currentPath === item.to
                      ? "bg-accent text-accent-foreground"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-4 flex flex-col gap-2">
                <Button asChild variant="outline">
                  <a href="mailto:choranamihub0@gmail.com">Email us</a>
                </Button>
                <Button asChild className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90">
                  <a href="https://wa.me/254713268806" target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

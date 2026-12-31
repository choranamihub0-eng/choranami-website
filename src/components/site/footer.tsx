import { Link } from "@tanstack/react-router";
import { Mail, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "Clubs", to: "/clubs" },
  { label: "ChoraNami Made", to: "/choranami-made" },
  { label: "ChoraNami Studio", to: "/choranami-studio" },
  { label: "Learning Hub", to: "/learning-hub" },
  { label: "Hackathons", to: "/hackathons" },
  { label: "Contact", to: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-cocoa text-warm-ivory">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link to="/" className="inline-block">
              <Logo theme="dark" className="h-10 md:h-12 max-w-[12rem]" />
            </Link>
            <p className="mt-4 max-w-xs text-sm/6 text-warm-ivory/80">
              A home for young creativity, practical learning and technology-led ideas.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold">Explore</h4>
            <ul className="mt-4 space-y-2">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-warm-ivory/80 transition-colors hover:text-golden-yellow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-semibold">Get in touch</h4>
            <p className="mt-2 text-sm text-warm-ivory/80">
              Have a question or idea? Reach out directly.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="border-warm-ivory/30 bg-transparent text-warm-ivory hover:bg-warm-ivory hover:text-cocoa"
              >
                <a href="mailto:choranamihub0@gmail.com">
                  <Mail className="mr-2 h-4 w-4" />
                  Email
                </a>
              </Button>
              <Button
                asChild
                size="sm"
                className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90"
              >
                <a href="https://wa.me/254713268806" target="_blank" rel="noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-warm-ivory/10 pt-6 text-center text-xs text-warm-ivory/60">
          © {new Date().getFullYear()} ChoraNami. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

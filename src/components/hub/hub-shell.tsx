import { useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";
import { supabase } from "@/integrations/supabase/client";

export function HubShell({ children, signedIn = false }: { children: ReactNode; signedIn?: boolean }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState(false);

  const signOut = async () => {
    setSigningOut(true);
    setSignOutError(false);
    await queryClient.cancelQueries();
    queryClient.clear();
    const { error } = await supabase.auth.signOut();
    setSigningOut(false);
    if (error) {
      setSignOutError(true);
      return;
    }
    await navigate({ to: "/hub/login", replace: true });
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-cocoa/10 bg-warm-ivory/95 backdrop-blur">
        <div className="site-container flex min-h-16 items-center justify-between gap-4 py-2">
          <div className="flex min-w-0 items-center gap-3 sm:gap-5">
            <Link to="/" aria-label="ChoraNami home" className="shrink-0">
              <Logo className="h-9 max-w-36 sm:h-10 sm:max-w-44" />
            </Link>
            <span className="hidden h-8 w-px bg-cocoa/15 sm:block" />
            <span className="min-w-0 text-xs font-semibold uppercase tracking-[0.16em] text-antique-gold sm:text-sm">
              Learning Hub
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {!signedIn && (
              <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
                <Link to="/">ChoraNami home <ArrowUpRight aria-hidden="true" /></Link>
              </Button>
            )}
            {signedIn && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={signOut}
                disabled={signingOut}
                aria-label="Sign out of the Learning Hub"
              >
                <LogOut aria-hidden="true" />
                <span className="hidden sm:inline">{signingOut ? "Signing out…" : "Sign out"}</span>
              </Button>
            )}
          </div>
        </div>
        {signOutError && (
          <p role="alert" className="site-container pb-2 text-right text-sm text-destructive">
            You could not be signed out. Please try again.
          </p>
        )}
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-cocoa/10 bg-warm-ivory px-4 py-5 text-center text-xs text-cocoa/60">
        ChoraNami Learning Hub · Staff-managed access
      </footer>
    </div>
  );
}
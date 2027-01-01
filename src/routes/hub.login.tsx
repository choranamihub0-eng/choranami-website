import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { ArrowRight, KeyRound, LockKeyhole } from "lucide-react";

import { HubShell } from "@/components/hub/hub-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { getHubRoles } from "@/lib/hub.functions";

export const Route = createFileRoute("/hub/login")({
  head: () => ({
    meta: [
      { title: "Learning Hub sign in | ChoraNami" },
      { name: "description", content: "Sign in to your staff-approved ChoraNami Learning Hub account." },
      { property: "og:title", content: "Learning Hub sign in | ChoraNami" },
      { property: "og:description", content: "Sign in to your ChoraNami Learning Hub account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HubLoginPage,
});

function HubLoginPage() {
  const navigate = useNavigate();
  const router = useRouter();
  const getRoles = useServerFn(getHubRoles);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPending(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) {
      setPending(false);
      setMessage("We couldn't sign you in. Check your email and password, then try again.");
      return;
    }

    try {
      const { roles } = await getRoles({ data: {} });
      if (roles.length === 0) {
        await supabase.auth.signOut();
        setPending(false);
        setMessage("This account does not have approved Hub access. Please contact the ChoraNami team.");
        return;
      }
      await router.invalidate();
      await navigate({ to: "/hub", replace: true });
    } catch {
      await supabase.auth.signOut();
      setPending(false);
      setMessage("We couldn't confirm Hub access just now. Please try again.");
    }
  };

  return (
    <HubShell>
      <section className="site-container grid min-h-[calc(100svh-8rem)] max-w-6xl items-center gap-8 py-8 md:grid-cols-[1.05fr_0.95fr] md:gap-12 md:py-12">
        <div className="order-2 max-w-xl px-1 pb-4 md:order-1 md:px-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold">ChoraNami · Learning Hub</p>
          <h1 className="mt-4 max-w-lg text-4xl font-semibold leading-tight text-cocoa sm:text-5xl lg:text-6xl">
            A space for learning, creating and growing.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-cocoa/75 sm:text-lg">
            Sign in with the email and password provided for your Hub account. Access is managed by the ChoraNami team.
          </p>
          <Link to="/" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cocoa underline-offset-4 hover:underline">
            Explore ChoraNami <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="order-1 rounded-[2rem] border border-cocoa/10 bg-card p-6 shadow-xl shadow-cocoa/5 sm:p-9 md:order-2">
          <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-antique-gold/15 text-cocoa">
            <KeyRound aria-hidden="true" className="h-6 w-6" />
          </div>
          <h2 className="text-3xl font-semibold text-cocoa">Welcome back</h2>
          <p className="mt-2 text-sm text-muted-foreground">Use your approved account to continue.</p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            {message && (
              <p role="alert" aria-live="polite" className="rounded-xl border border-destructive/25 bg-destructive/10 p-3 text-sm text-destructive">
                {message}
              </p>
            )}
            <div className="space-y-2">
              <Label htmlFor="hub-email">Email</Label>
              <Input
                id="hub-email"
                type="email"
                autoComplete="username"
                inputMode="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hub-password">Password</Label>
              <div className="relative">
                <LockKeyhole aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="hub-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
            <Button type="submit" disabled={pending} className="h-11 w-full rounded-full bg-cocoa text-warm-ivory hover:bg-cocoa/90">
              {pending ? "Signing in…" : "Sign in to the Learning Hub"}
            </Button>
          </form>

          <div className="mt-6 border-t border-cocoa/10 pt-5 text-sm text-cocoa/70">
            Need access? Contact the ChoraNami team at{" "}
            <a className="font-semibold text-cocoa underline underline-offset-4" href="mailto:choranamihub0@gmail.com">
              choranamihub0@gmail.com
            </a>.
          </div>
        </div>
      </section>
    </HubShell>
  );
}
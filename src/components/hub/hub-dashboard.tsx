import { HubShell } from "@/components/hub/hub-shell";
import type { HubRole } from "@/lib/hub-roles";

const roleLabels: Record<HubRole, string> = {
  admin: "Administrator",
  tutor: "Tutor",
  reviewer: "Reviewer",
  learner: "Learner",
};

export function HubDashboard({ role }: { role: Exclude<HubRole, "admin"> }) {
  return (
    <HubShell signedIn>
      <section className="site-container py-10 sm:py-14 lg:py-20">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] bg-cocoa px-6 py-12 text-warm-ivory shadow-xl shadow-cocoa/10 sm:px-12 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full border border-golden-yellow/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -top-12 h-40 w-40 rounded-full border border-antique-gold/30"
          />
          <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-golden-yellow">
            {roleLabels[role]} access
          </p>
          <h1 className="relative mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
            Welcome to your Learning Hub
          </h1>
          <p className="relative mt-5 max-w-2xl text-base leading-7 text-warm-ivory/80 sm:text-lg">
            Your lessons will appear here once access is approved.
          </p>
        </div>
      </section>
    </HubShell>
  );
}
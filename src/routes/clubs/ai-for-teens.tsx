import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, Cpu, ExternalLink, Lightbulb, Rocket } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/clubs/ai-for-teens")({
  component: AiForTeensClubPage,
});

const tracks = [
  {
    step: "01",
    icon: Cpu,
    title: "Understand Technology",
    description:
      "Learners explore computers, digital technology, artificial intelligence and how technology works in everyday life.",
  },
  {
    step: "02",
    icon: Bot,
    title: "Create with Technology",
    description:
      "Learners use digital tools to develop creative work, explore graphic design, branding and website development.",
  },
  {
    step: "03",
    icon: Rocket,
    title: "Innovate with AI",
    description:
      "Learners explore AI applications, develop ideas, solve problems and work towards practical digital projects.",
  },
];

function AiForTeensClubPage() {
  return (
    <div className="flex flex-col px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-6 text-sm text-muted-foreground">
          <Link to="/clubs" className="hover:text-cocoa">
            ← ChoraNami Clubs
          </Link>
        </div>
        <div className="text-center">
          <Lightbulb className="mx-auto h-10 w-10 text-antique-gold" />
          <h1 className="mt-4 font-heading text-4xl font-bold text-cocoa md:text-5xl">
            AI for Teens Club
          </h1>
          <p className="mt-3 font-heading text-2xl font-semibold text-cocoa">
            Understand. Create. Innovate.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-cocoa/80">
            Technology and AI education for ages 13–18. This is the same programme offered through
            the ChoraNami Learning Hub, delivered here as a guided club experience.
          </p>
        </div>

        <div className="mt-12 grid gap-6">
          {tracks.map((track) => (
            <Card key={track.title} className="border-border/60 bg-card">
              <CardHeader>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-antique-gold/40 bg-antique-gold/10 font-heading text-sm font-semibold text-cocoa">
                    {track.step}
                  </span>
                  <track.icon className="h-6 w-6 text-antique-gold" />
                  <CardTitle className="font-heading text-xl text-cocoa">{track.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-cocoa/80">{track.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-border/60 bg-card p-8 text-center">
          <h2 className="font-heading text-2xl font-semibold text-cocoa">
            Also on the Learning Hub
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-cocoa/80">
            For the full programme overview, module information and enrolment details, visit the
            ChoraNami Learning Hub page.
          </p>
          <Button
            asChild
            variant="outline"
            className="mt-6 border-cocoa/30 text-cocoa hover:bg-cocoa/5"
          >
            <Link to="/learning-hub">
              Visit Learning Hub <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 text-center">
          <p className="text-cocoa/80">Interested in joining the AI for Teens Club?</p>
          <Button asChild className="mt-4 bg-cocoa text-warm-ivory hover:bg-cocoa/90">
            <Link to="/contact">Enquire About This Club</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

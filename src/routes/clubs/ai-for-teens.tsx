import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, Cpu, Lightbulb, Rocket } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/clubs/ai-for-teens")({
  component: AiForTeensPage,
});

const tracks = [
  {
    step: "01",
    icon: Cpu,
    title: "Understand Technology",
    description:
      "Build digital literacy, learn how software and hardware work, and understand the real-world impact of technology.",
  },
  {
    step: "02",
    icon: Bot,
    title: "Create with Technology",
    description:
      "Move from consumer to creator through hands-on projects in coding, apps, websites and digital media.",
  },
  {
    step: "03",
    icon: Rocket,
    title: "Innovate with AI",
    description:
      "Explore artificial intelligence tools, experiment responsibly and develop ideas that solve real problems.",
  },
];

const skills = [
  "Computational thinking",
  "Digital creativity",
  "Responsible tech use",
  "Project-based problem-solving",
];

const projects = [
  "Simple apps and websites",
  "AI-assisted design projects",
  "Digital prototypes",
  "Tech-driven solutions",
];

function AiForTeensPage() {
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
            AI for Teens
          </h1>
          <p className="mt-3 font-heading text-2xl font-semibold text-cocoa">
            Understand. Create. Innovate.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/80">
            Technology and AI education for ages 13–18. Three learning tracks take teens from
            digital literacy to building real, responsible projects with AI.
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

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Card className="border-border/60 bg-card">
            <CardHeader>
              <Bot className="h-7 w-7 text-antique-gold" />
              <CardTitle className="font-heading text-lg text-cocoa">Skills developed</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-cocoa/80">
                {skills.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-golden-yellow" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="border-border/60 bg-card">
            <CardHeader>
              <Rocket className="h-7 w-7 text-antique-gold" />
              <CardTitle className="font-heading text-lg text-cocoa">Example projects</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-cocoa/80">
                {projects.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-golden-yellow" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <p className="text-cocoa/80">Ages 13–18. No prior experience needed for Track 1.</p>
          <Button asChild className="mt-4 bg-cocoa text-warm-ivory hover:bg-cocoa/90">
            <Link to="/contact">Enquire About This Club</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

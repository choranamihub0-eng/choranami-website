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
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/80">
            Technology and AI education for ages 13–18.
          </p>
        </div>

        <div className="mt-12 grid gap-6">
          {tracks.map((track, index) => (
            <Card key={track.title} className="border-border/60 bg-card">
              <CardHeader>
                <div className="flex items-center gap-4">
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

        <div className="mt-12 text-center">
          <p className="text-cocoa/80">Ages 13–18. No prior experience needed for Track 1.</p>
          <Button asChild className="mt-4 bg-cocoa text-warm-ivory hover:bg-cocoa/90">
            <Link to="/contact">Enquire about AI for Teens</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

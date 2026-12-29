import { createFileRoute, Link } from "@tanstack/react-router";
import { Brain, Code, Cpu, Rocket } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/learning-hub")({
  component: LearningHubPage,
});

function LearningHubPage() {
  return (
    <div className="flex flex-col px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center">
          <Brain className="mx-auto h-10 w-10 text-antique-gold" />
          <h1 className="mt-4 font-heading text-4xl font-bold text-cocoa md:text-5xl">
            AI for Teens Learning Hub
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-cocoa/80">
            Understand. Create. Innovate. A learning platform where teenagers explore artificial
            intelligence, build projects and prepare for the future.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            {
              icon: Brain,
              title: "AI Foundations",
              description:
                "Learn how AI works, where it is used and how to use it responsibly and creatively.",
            },
            {
              icon: Code,
              title: "Coding & Projects",
              description:
                "Move from beginner exercises to building apps, models and experiments you can share.",
            },
            {
              icon: Cpu,
              title: "Maker Labs",
              description: "Combine hardware, data and design to solve problems in your community.",
            },
            {
              icon: Rocket,
              title: "Build Portfolio",
              description:
                "Publish your projects, get feedback and build a portfolio that opens doors.",
            },
          ].map((track) => (
            <Card key={track.title} className="border-border/60 bg-card">
              <CardHeader>
                <track.icon className="h-8 w-8 text-antique-gold" />
                <CardTitle className="font-heading text-xl text-cocoa">{track.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-cocoa/80">{track.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-border/60 bg-card p-8 md:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="font-heading text-2xl font-bold text-cocoa">
                Ready to start learning?
              </h2>
              <p className="mt-2 text-cocoa/80">
                Join the next cohort and get updates on lessons, projects and events.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90"
            >
              <Link to="/contact">Join the Learning Hub</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

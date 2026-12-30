import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, Trophy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/hackathons")({
  component: HackathonsPage,
});

function HackathonsPage() {
  return (
    <div className="flex flex-col px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center">
          <Trophy className="mx-auto h-10 w-10 text-antique-gold" />
          <h1 className="mt-4 font-heading text-4xl font-bold text-cocoa md:text-5xl">
            Hackathons & Innovation Challenges
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-cocoa/80">
            Discover opportunities to turn ideas into real-world solutions. New events will be added
            here as they open.
          </p>
        </div>

        <div className="mt-12">
          <Card className="border-border/60 bg-card">
            <CardHeader>
              <CardTitle className="font-heading text-2xl text-cocoa">
                Opportunities coming soon
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-cocoa/80">
                We are preparing hackathons and innovation challenges for teens. Register your
                interest and we will let you know as soon as registration opens.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button asChild className="bg-cocoa text-warm-ivory hover:bg-cocoa/90">
                  <Link to="/contact">Register interest</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-cocoa/30 text-cocoa hover:bg-cocoa/5"
                >
                  <a href="https://wa.me/254713268806" target="_blank" rel="noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp us
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16">
          <h2 className="text-center font-heading text-2xl font-bold text-cocoa">What to expect</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              "Real-world challenge briefs",
              "Mentor guidance and workshops",
              "Recognition for your portfolio",
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-border/60 bg-card p-6 text-center"
              >
                <p className="font-medium text-cocoa">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

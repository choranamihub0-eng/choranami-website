import { createFileRoute, Link } from "@tanstack/react-router";
import { Trophy, Calendar, Clock, MapPin } from "lucide-react";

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
            Discover opportunities to turn ideas into real-world solutions. Check back regularly —
            new events are added as they open.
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
                We are preparing our first season of hackathons and innovation challenges for teens.
                While there are no open events right now, you can register your interest to be the
                first to know when registration opens.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="flex items-center gap-3 rounded-lg bg-warm-ivory/50 p-4">
                  <Calendar className="h-5 w-5 text-antique-gold" />
                  <span className="text-sm font-medium text-cocoa">Season opens soon</span>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-warm-ivory/50 p-4">
                  <Clock className="h-5 w-5 text-antique-gold" />
                  <span className="text-sm font-medium text-cocoa">1–3 day events</span>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-warm-ivory/50 p-4">
                  <MapPin className="h-5 w-5 text-antique-gold" />
                  <span className="text-sm font-medium text-cocoa">Online & in-person</span>
                </div>
              </div>
              <div className="mt-8">
                <Button asChild className="bg-cocoa text-warm-ivory hover:bg-cocoa/90">
                  <Link to="/contact">Register interest</Link>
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
              "Mentors & workshops",
              "Prizes and portfolio recognition",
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

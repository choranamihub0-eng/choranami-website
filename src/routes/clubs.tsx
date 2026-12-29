import { createFileRoute, Link } from "@tanstack/react-router";
import { Users, Sparkles, Calendar } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/clubs")({
  component: ClubsPage,
});

function ClubsPage() {
  return (
    <div className="flex flex-col px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center">
          <Users className="mx-auto h-10 w-10 text-antique-gold" />
          <h1 className="mt-4 font-heading text-4xl font-bold text-cocoa md:text-5xl">
            Clubs & Programmes
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/80">
            In-person and hybrid clubs where young people explore creativity, technology and
            entrepreneurship together.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Sparkles,
              title: "Creativity Club",
              description:
                "A space to try design, storytelling and digital making — no experience needed.",
            },
            {
              icon: Users,
              title: "Tech Club",
              description:
                "Weekly sessions on coding, AI basics and building real projects with peers.",
            },
            {
              icon: Calendar,
              title: "Startup Sprint",
              description:
                "Short programmes that take an idea from concept to pitch in a few weeks.",
            },
          ].map((club) => (
            <Card key={club.title} className="border-border/60 bg-card">
              <CardHeader>
                <club.icon className="h-8 w-8 text-antique-gold" />
                <CardTitle className="font-heading text-xl text-cocoa">{club.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-cocoa/80">{club.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-cocoa/80">
            Want to bring a ChoraNami club to your school or community?
          </p>
          <Button asChild className="mt-4 bg-cocoa text-warm-ivory hover:bg-cocoa/90">
            <Link to="/contact">Enquire about clubs</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

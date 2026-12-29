import { createFileRoute, Link } from "@tanstack/react-router";
import { Hand, Heart, Scissors, Spool } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/clubs/crochet-club")({
  component: CrochetClubPage,
});

const explore = [
  "Crochet tools, yarn and materials",
  "Basic crochet stitches",
  "Reading simple patterns",
  "Making flowers and small projects",
  "Creating handmade accessories",
];

const skills = [
  "Patience and focus",
  "Hand-eye coordination",
  "Pattern following",
  "Problem-solving",
];

const projects = [
  "Crochet flowers and appliqués",
  "Small accessories",
  "Handmade gifts",
  "Yarn-based decorative pieces",
];

function CrochetClubPage() {
  return (
    <div className="flex flex-col px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-6 text-sm text-muted-foreground">
          <Link to="/clubs" className="hover:text-cocoa">
            ← ChoraNami Clubs
          </Link>
        </div>
        <div className="text-center">
          <Spool className="mx-auto h-10 w-10 text-antique-gold" />
          <h1 className="mt-4 font-heading text-4xl font-bold text-cocoa md:text-5xl">
            Crochet Club
          </h1>
          <p className="mt-3 font-heading text-2xl font-semibold text-cocoa">
            Learn a Stitch. Create Something New.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/80">
            The Crochet Club introduces learners to the art of working with yarn to create handmade
            pieces. Through guided projects, learners develop patience, coordination and
            problem-solving skills while learning to transform simple stitches into creative
            products.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Card className="border-border/60 bg-card">
            <CardHeader>
              <Spool className="h-7 w-7 text-antique-gold" />
              <CardTitle className="font-heading text-lg text-cocoa">
                What learners explore
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-cocoa/80">
                {explore.map((item) => (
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
              <Hand className="h-7 w-7 text-antique-gold" />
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
              <Heart className="h-7 w-7 text-antique-gold" />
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
          <Button asChild className="bg-cocoa text-warm-ivory hover:bg-cocoa/90">
            <Link to="/contact">Enquire About This Club</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

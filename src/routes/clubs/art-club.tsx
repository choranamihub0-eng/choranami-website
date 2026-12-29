import { createFileRoute, Link } from "@tanstack/react-router";
import { Brush, Heart, Palette, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/clubs/art-club")({
  component: ArtClubPage,
});

const explore = [
  "Drawing and painting",
  "Pottery and clay modelling",
  "Mixed-media art",
  "Creative crafts",
  "Textile and bead art",
];

const skills = [
  "Creative expression",
  "Hand-eye coordination",
  "Material exploration",
  "Personal style development",
];

const projects = [
  "Original drawings and paintings",
  "Clay pots and sculptures",
  "Mixed-media collages",
  "Textile and bead pieces",
];

function ArtClubPage() {
  return (
    <div className="flex flex-col px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-6 text-sm text-muted-foreground">
          <Link to="/clubs" className="hover:text-cocoa">
            ← ChoraNami Clubs
          </Link>
        </div>
        <div className="text-center">
          <Palette className="mx-auto h-10 w-10 text-antique-gold" />
          <h1 className="mt-4 font-heading text-4xl font-bold text-cocoa md:text-5xl">Art Club</h1>
          <p className="mt-3 font-heading text-2xl font-semibold text-cocoa">
            Imagine. Create. Express.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/80">
            The Art Club introduces learners to different forms of artistic expression through
            practical, hands-on activities. From drawing and painting to pottery, clay modelling and
            mixed-media projects, learners explore their creativity while developing their own
            artistic style.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Card className="border-border/60 bg-card">
            <CardHeader>
              <Sparkles className="h-7 w-7 text-antique-gold" />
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
              <Brush className="h-7 w-7 text-antique-gold" />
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

        <div className="mt-12 rounded-2xl border border-border/60 bg-card p-8 text-center">
          <h2 className="font-heading text-2xl font-semibold text-cocoa">Special experiences</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <span className="rounded-full border border-antique-gold/40 bg-antique-gold/10 px-5 py-2 text-sm font-medium text-cocoa">
              Artogether
            </span>
            <span className="rounded-full border border-antique-gold/40 bg-antique-gold/10 px-5 py-2 text-sm font-medium text-cocoa">
              Party Boom
            </span>
          </div>
          <p className="mx-auto mt-4 max-w-xl text-sm text-cocoa/80">
            Artogether brings learners together for collaborative creative sessions. Party Boom
            turns birthdays and celebrations into hands-on art experiences.
          </p>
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

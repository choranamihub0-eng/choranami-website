import { createFileRoute, Link } from "@tanstack/react-router";
import { Lightbulb, PenTool, Ruler, Scissors, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/clubs/fashion-club")({
  component: FashionDesignClubPage,
});

const explore = [
  "Fashion illustration and sketching",
  "Colour, fabric and pattern exploration",
  "Clothing design concepts",
  "Creative collections and design projects",
  "Design thinking and presentation",
];

const skills = [
  "Visual communication",
  "Creative problem-solving",
  "Attention to detail",
  "Personal style development",
];

const projects = [
  "Fashion sketches and illustrations",
  "Fabric mood boards",
  "Mini clothing collections",
  "Design concept presentations",
];

function FashionDesignClubPage() {
  return (
    <div className="flex flex-col px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-6 text-sm text-muted-foreground">
          <Link to="/clubs" className="hover:text-cocoa">
            ← ChoraNami Clubs
          </Link>
        </div>
        <div className="text-center">
          <Sparkles className="mx-auto h-10 w-10 text-antique-gold" />
          <h1 className="mt-4 font-heading text-4xl font-bold text-cocoa md:text-5xl">
            Fashion & Design Club
          </h1>
          <p className="mt-3 font-heading text-2xl font-semibold text-cocoa">
            Think it. Design it. Make it.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/80">
            The Fashion & Design Club introduces learners to the creative world of fashion. Learners
            explore design concepts, develop fashion illustrations, experiment with colours and
            patterns, and turn their ideas into original design projects.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Card className="border-border/60 bg-card">
            <CardHeader>
              <PenTool className="h-7 w-7 text-antique-gold" />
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
              <Ruler className="h-7 w-7 text-antique-gold" />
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
              <Scissors className="h-7 w-7 text-antique-gold" />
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

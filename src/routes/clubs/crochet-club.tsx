import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Heart, Scissors, Spool } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/clubs/crochet-club")({
  component: CrochetClubPage,
});

const features = [
  {
    icon: Spool,
    title: "Foundations & stitches",
    description: "Start with the basics and build muscle memory through guided practice.",
  },
  {
    icon: Scissors,
    title: "Patterns & projects",
    description: "Follow patterns or adapt them to make accessories, homeware and gifts.",
  },
  {
    icon: Heart,
    title: "Creative products",
    description: "Develop handmade pieces that can be shared, gifted or sold.",
  },
  {
    icon: BookOpen,
    title: "School programme Crochet Book",
    description: "Mandatory crochet workbook used across our school programme sessions.",
  },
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
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/80">
            Crochet foundations, stitches, patterns, creative projects and handmade products.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {features.map((feature) => (
            <Card key={feature.title} className="border-border/60 bg-card">
              <CardHeader>
                <feature.icon className="h-8 w-8 text-antique-gold" />
                <CardTitle className="font-heading text-xl text-cocoa">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-cocoa/80">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-cocoa/80">Pick up a hook and join a relaxed, creative community.</p>
          <Button asChild className="mt-4 bg-cocoa text-warm-ivory hover:bg-cocoa/90">
            <Link to="/contact">Enquire about Crochet Club</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, Brush, Scissors, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const clubs = [
  {
    slug: "art-club",
    title: "Art Club",
    icon: Brush,
    summary:
      "Drawing, painting, pottery, clay modelling, mixed-media art, creative crafts and textile and bead art.",
  },
  {
    slug: "fashion-club",
    title: "Fashion Club",
    icon: Scissors,
    summary:
      "Fashion illustration, clothing design, styling, sewing and garment creation. Think it. Design it. Make it.",
  },
  {
    slug: "crochet-club",
    title: "Crochet Club",
    icon: ShoppingBag,
    summary:
      "Crochet foundations, stitches, patterns, creative projects and handmade products — including the mandatory Crochet Book for the school programme.",
  },
  {
    slug: "ai-for-teens",
    title: "AI for Teens",
    icon: Bot,
    summary:
      "Technology and AI education for ages 13–18 with three learning tracks: Understand Technology, Create with Technology and Innovate with AI.",
  },
];

export const Route = createFileRoute("/clubs")({
  component: ClubsPage,
});

function ClubsPage() {
  return (
    <div className="flex flex-col px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold text-cocoa md:text-5xl">
            ChoraNami Clubs
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/80">
            Four creative spaces where young people develop skills, build confidence and share their
            work with others.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {clubs.map((club) => (
            <Card key={club.slug} className="border-border/60 bg-card">
              <CardHeader>
                <club.icon className="h-8 w-8 text-antique-gold" />
                <CardTitle className="font-heading text-2xl text-cocoa">{club.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-cocoa/80">{club.summary}</p>
                <Button
                  asChild
                  variant="outline"
                  className="mt-6 border-cocoa/30 text-cocoa hover:bg-cocoa/5"
                >
                  <Link to={`/clubs/${club.slug}`}>Explore {club.title}</Link>
                </Button>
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

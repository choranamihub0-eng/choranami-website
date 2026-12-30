import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, Brush, Gem, Palette, Scissors, Spool } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const clubs = [
  {
    to: "/clubs/art-club",
    title: "Art Club",
    tagline: "Imagine. Create. Express.",
    icon: Palette,
    summary:
      "Drawing, painting, pottery, clay modelling, mixed-media art, creative crafts and textile and bead art.",
  },
  {
    to: "/clubs/fashion-club",
    title: "Fashion & Design Club",
    tagline: "Think it. Design it. Make it.",
    icon: Scissors,
    summary:
      "Fashion illustration, design concepts, colour and fabric exploration, and original creative collections.",
  },
  {
    to: "/clubs/beading-club",
    title: "Beading Club",
    tagline: "Create. Connect. Make Something Beautiful.",
    icon: Gem,
    summary:
      "Bracelet and necklace making, beaded accessories, colour combinations and decorative bead art.",
  },
  {
    to: "/clubs/crochet-club",
    title: "Crochet Club",
    tagline: "Learn a Stitch. Create Something New.",
    icon: Spool,
    summary:
      "Crochet tools, basic stitches, simple patterns, handmade accessories and small yarn projects.",
  },
  {
    to: "/learning-hub",
    title: "AI for Teens",
    tagline: "Understand. Create. Innovate.",
    icon: Bot,
    summary:
      "Technology education for ages 13–18 with three tracks: Understand Technology, Create with Technology and Innovate with AI.",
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
          <Brush className="mx-auto h-10 w-10 text-antique-gold" />
          <h1 className="mt-4 font-heading text-4xl font-bold text-cocoa md:text-5xl">
            ChoraNami Clubs
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/80">
            Creative spaces where young people develop skills, build confidence and share their work
            with others.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {clubs.map((club) => (
            <Card key={club.to} className="border-border/60 bg-card">
              <CardHeader>
                <club.icon className="h-8 w-8 text-antique-gold" />
                <CardTitle className="font-heading text-2xl text-cocoa">{club.title}</CardTitle>
                <p className="text-sm font-medium text-antique-gold">{club.tagline}</p>
              </CardHeader>
              <CardContent>
                <p className="text-cocoa/80">{club.summary}</p>
                <Button
                  asChild
                  variant="outline"
                  className="mt-6 border-cocoa/30 text-cocoa hover:bg-cocoa/5"
                >
                  <Link to={club.to}>Explore {club.title}</Link>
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

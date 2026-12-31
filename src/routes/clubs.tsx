import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, Brush, Gem, Palette, Scissors, Spool } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eyebrow } from "@/components/site/eyebrow";
import { FadeIn } from "@/components/site/fade-in";

const clubs = [
  {
    to: "/clubs/art-club",
    title: "Art Club",
    tagline: "Imagine. Create. Express.",
    icon: Palette,
    image: "/images/clubs-art.jpg",
    summary:
      "Drawing, painting, pottery, clay modelling, mixed-media art, creative crafts and textile and bead art.",
  },
  {
    to: "/clubs/fashion-club",
    title: "Fashion & Design Club",
    tagline: "Think it. Design it. Make it.",
    icon: Scissors,
    image: "/images/clubs-fashion.jpg",
    summary:
      "Fashion illustration, design concepts, colour and fabric exploration, and original creative collections.",
  },
  {
    to: "/clubs/beading-club",
    title: "Beading Club",
    tagline: "Create. Connect. Make Something Beautiful.",
    icon: Gem,
    image: "/images/clubs-beading.jpg",
    summary:
      "Bracelet and necklace making, beaded accessories, colour combinations and decorative bead art.",
  },
  {
    to: "/clubs/crochet-club",
    title: "Crochet Club",
    tagline: "Learn a Stitch. Create Something New.",
    icon: Spool,
    image: "/images/clubs-crochet.jpg",
    summary:
      "Crochet tools, basic stitches, simple patterns, handmade accessories and small yarn projects.",
  },
  {
    to: "/learning-hub",
    title: "AI for Teens",
    tagline: "Understand. Create. Innovate.",
    icon: Bot,
    image: "/images/tile-learning.jpg",
    summary:
      "Technology education for ages 13–18 with three tracks: Understand Technology, Create with Technology and Innovate with AI.",
  },
];

export const Route = createFileRoute("/clubs")({
  component: ClubsPage,
});

function ClubsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-warm-ivory px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-5xl">
          <FadeIn>
            <div className="text-center">
              <Brush className="mx-auto h-10 w-10 text-antique-gold" />
              <h1 className="mt-4 font-heading text-5xl font-bold text-cocoa md:text-6xl lg:text-7xl">
                ChoraNami Clubs
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/70 md:text-xl">
                Creative spaces where young people develop skills, build confidence and share their
                work with others.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Clubs grid */}
      <section className="bg-soft-sand px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2">
            {clubs.map((club, index) => (
              <FadeIn key={club.to} delay={index * 70}>
                <Card className="group overflow-hidden rounded-[2.5rem] border-border/60 bg-card shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                  <div className="h-56 overflow-hidden">
                    <img
                      src={club.image}
                      alt={`${club.title} activity`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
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
                      className="mt-6 rounded-full border-cocoa/30 text-cocoa hover:bg-cocoa/5"
                    >
                      <Link to={club.to}>Explore {club.title}</Link>
                    </Button>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cocoa px-4 py-20 text-warm-ivory md:py-28">
        <div className="container mx-auto max-w-4xl text-center">
          <FadeIn>
            <Eyebrow dark>Bring ChoraNami to you</Eyebrow>
            <h2 className="mt-4 font-heading text-3xl font-bold md:text-4xl">
              Want to start a club at your school or in your community?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-warm-ivory/80">
              We run weekly practical clubs with materials, aprons and end-of-term reporting.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-8 bg-golden-yellow text-cocoa hover:bg-golden-yellow/90"
            >
              <Link to="/contact">Enquire about clubs</Link>
            </Button>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

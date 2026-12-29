import { createFileRoute, Link } from "@tanstack/react-router";
import { PenTool, Ruler, Shirt, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/clubs/fashion-club")({
  component: FashionClubPage,
});

const tracks = [
  {
    icon: PenTool,
    title: "Fashion illustration",
    description: "Learn to sketch ideas and develop your own design language.",
  },
  {
    icon: Ruler,
    title: "Clothing design & styling",
    description: "Explore colour, fabric, silhouette and how to build a cohesive look.",
  },
  {
    icon: Shirt,
    title: "Sewing & garment creation",
    description: "Move from paper pattern to finished piece in guided sessions.",
  },
  {
    icon: Sparkles,
    title: "Creative finishing",
    description: "Add surface detail and personal touches that make each piece yours.",
  },
];

function FashionClubPage() {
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
            Fashion Club
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/80">
            Fashion illustration, clothing design, styling, sewing and garment creation.
          </p>
          <p className="mt-3 font-heading text-2xl font-semibold text-cocoa">
            Think it. Design it. Make it.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {tracks.map((track) => (
            <Card key={track.title} className="border-border/60 bg-card">
              <CardHeader>
                <track.icon className="h-8 w-8 text-antique-gold" />
                <CardTitle className="font-heading text-xl text-cocoa">{track.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-cocoa/80">{track.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-cocoa/80">Ready to bring your fashion ideas to life?</p>
          <Button asChild className="mt-4 bg-cocoa text-warm-ivory hover:bg-cocoa/90">
            <Link to="/contact">Enquire about Fashion Club</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

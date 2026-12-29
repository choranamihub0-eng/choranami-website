import { createFileRoute, Link } from "@tanstack/react-router";
import { Palette, Camera, Mic, PenTool } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/choranami-studio")({
  component: ChoranamiStudioPage,
});

function ChoranamiStudioPage() {
  return (
    <div className="flex flex-col px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center">
          <Palette className="mx-auto h-10 w-10 text-antique-gold" />
          <h1 className="mt-4 font-heading text-4xl font-bold text-cocoa md:text-5xl">
            ChoraNami Studio
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/80">
            Creative production services and a training ground for young designers, content creators
            and media makers.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Camera,
              title: "Photo & Video",
              description: "Production support for events, products and campaigns.",
            },
            {
              icon: PenTool,
              title: "Design",
              description: "Branding, social graphics and visual storytelling.",
            },
            {
              icon: Mic,
              title: "Audio & Podcasts",
              description: "Recording, editing and show development support.",
            },
            {
              icon: Palette,
              title: "Creative Training",
              description: "Workshops that teach the tools behind professional creative work.",
            },
          ].map((service) => (
            <Card key={service.title} className="border-border/60 bg-card">
              <CardHeader>
                <service.icon className="h-8 w-8 text-antique-gold" />
                <CardTitle className="font-heading text-lg text-cocoa">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-cocoa/80">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-cocoa/80">Want to book the studio or join a training?</p>
          <Button asChild className="mt-4 bg-cocoa text-warm-ivory hover:bg-cocoa/90">
            <Link to="/contact">Get in touch</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

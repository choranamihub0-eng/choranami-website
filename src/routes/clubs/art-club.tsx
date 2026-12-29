import { createFileRoute, Link } from "@tanstack/react-router";
import { Cake, Palette, PartyPopper, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/clubs/art-club")({
  component: ArtClubPage,
});

const activities = [
  "Drawing and painting",
  "Pottery and clay modelling",
  "Beading",
  "Embroidery and beaded embroidery",
  "Textile & Bead Art",
  "Mixed-media art",
  "Creative crafts",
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
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/80">
            Drawing, painting, pottery, clay modelling, mixed-media art, creative crafts and textile
            and bead art.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Card className="border-border/60 bg-card">
            <CardHeader>
              <PartyPopper className="h-8 w-8 text-antique-gold" />
              <CardTitle className="font-heading text-xl text-cocoa">Party Boom</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-cocoa/80">
                Creative celebrations, birthdays and art parties where guests make something
                memorable to take home.
              </p>
            </CardContent>
          </Card>
          <Card className="border-border/60 bg-card">
            <CardHeader>
              <Users className="h-8 w-8 text-antique-gold" />
              <CardTitle className="font-heading text-xl text-cocoa">Artogether</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-cocoa/80">
                Group creative experiences designed to connect people through shared art-making.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 rounded-2xl border border-border/60 bg-card p-8">
          <h2 className="font-heading text-2xl font-semibold text-cocoa">What you will create</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {activities.map((activity) => (
              <li key={activity} className="flex items-start gap-3 text-cocoa/80">
                <span className="mt-1 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-golden-yellow" />
                {activity}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 text-center">
          <p className="text-cocoa/80">
            Bring your imagination. We supply the guidance and materials.
          </p>
          <Button asChild className="mt-4 bg-cocoa text-warm-ivory hover:bg-cocoa/90">
            <Link to="/contact">Enquire about Art Club</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

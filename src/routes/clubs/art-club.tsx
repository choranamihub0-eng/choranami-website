import { createFileRoute } from "@tanstack/react-router";
import { Brush, Heart, Palette, Sparkles } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ClubDetailLayout } from "@/components/site/club-detail-layout";
import { FadeIn } from "@/components/site/fade-in";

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
    <ClubDetailLayout
      icon={Palette}
      title="Art Club"
      tagline="Imagine. Create. Express."
      description="The Art Club introduces learners to different forms of artistic expression through practical, hands-on activities. From drawing and painting to pottery, clay modelling and mixed-media projects, learners explore their creativity while developing their own artistic style."
      image="/images/clubs-art.jpg"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { icon: Sparkles, title: "What learners explore", items: explore },
          { icon: Brush, title: "Skills developed", items: skills },
          { icon: Heart, title: "Example projects", items: projects },
        ].map((card, index) => (
          <FadeIn key={card.title} delay={index * 80}>
            <Card className="h-full rounded-[2rem] border-border/60 bg-card shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
              <CardHeader>
                <card.icon className="h-7 w-7 text-antique-gold" />
                <CardTitle className="font-heading text-xl text-cocoa">{card.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-cocoa/80">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-golden-yellow" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={250}>
        <div className="mt-12 rounded-[2.5rem] bg-warm-ivory p-8 text-center md:p-12">
          <h2 className="font-heading text-2xl font-semibold text-cocoa">Special experiences</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <span className="rounded-full border border-antique-gold/40 bg-antique-gold/10 px-5 py-2 text-sm font-medium text-cocoa">
              Artogether
            </span>
            <span className="rounded-full border border-antique-gold/40 bg-antique-gold/10 px-5 py-2 text-sm font-medium text-cocoa">
              Party Boom
            </span>
          </div>
          <p className="mx-auto mt-4 max-w-xl text-cocoa/80">
            Artogether brings learners together for collaborative creative sessions. Party Boom
            turns birthdays and celebrations into hands-on art experiences.
          </p>
        </div>
      </FadeIn>
    </ClubDetailLayout>
  );
}

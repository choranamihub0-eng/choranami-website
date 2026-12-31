import { createFileRoute } from "@tanstack/react-router";
import { Gem, Heart, Palette, Sparkles } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ClubDetailLayout } from "@/components/site/club-detail-layout";
import { FadeIn } from "@/components/site/fade-in";

export const Route = createFileRoute("/clubs/beading-club")({
  component: BeadingClubPage,
});

const explore = [
  "Bracelet and necklace making",
  "Beaded accessories",
  "Colour and pattern combinations",
  "Beadwork techniques",
  "Decorative bead art",
];

const skills = [
  "Fine motor control",
  "Pattern design",
  "Patience and precision",
  "Creative craftsmanship",
];

const projects = [
  "Beaded bracelets and necklaces",
  "Decorative accessories",
  "Colour-coordinated pieces",
  "Handmade gifts",
];

function BeadingClubPage() {
  return (
    <ClubDetailLayout
      icon={Gem}
      title="Beading Club"
      tagline="Create. Connect. Make Something Beautiful."
      description="The Beading Club develops creativity and practical design skills through beadwork. Learners experiment with colours, shapes and patterns while creating unique accessories and decorative pieces."
      image="/images/clubs-beading.jpg"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { icon: Palette, title: "What learners explore", items: explore },
          { icon: Sparkles, title: "Skills developed", items: skills },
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
    </ClubDetailLayout>
  );
}

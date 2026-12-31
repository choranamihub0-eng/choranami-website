import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, Trophy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eyebrow } from "@/components/site/eyebrow";
import { FadeIn } from "@/components/site/fade-in";

export const Route = createFileRoute("/hackathons")({
  component: HackathonsPage,
});

const expectations = [
  "Real-world challenge briefs",
  "Mentor guidance and workshops",
  "Recognition for your portfolio",
];

function HackathonsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-warm-ivory px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-5xl">
          <FadeIn>
            <div className="text-center">
              <Trophy className="mx-auto h-10 w-10 text-antique-gold" />
              <h1 className="mt-4 font-heading text-5xl font-bold leading-[1.05] text-cocoa md:text-6xl lg:text-7xl">
                Hackathons & Innovation Challenges
              </h1>
              <p className="mx-auto mt-4 max-w-3xl text-lg text-cocoa/70 md:text-xl">
                Discover opportunities to turn ideas into real-world solutions. New events will be
                added here as they open.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Coming soon */}
      <section className="bg-soft-sand px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-5xl">
          <FadeIn>
            <Card className="rounded-[2.5rem] border-border/60 bg-card p-2 shadow-lg">
              <CardHeader className="p-8 md:p-12">
                <Eyebrow>Coming soon</Eyebrow>
                <CardTitle className="mt-3 font-heading text-3xl text-cocoa md:text-4xl">
                  Opportunities on the way
                </CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8 md:px-12 md:pb-12">
                <p className="max-w-2xl text-lg text-cocoa/80">
                  We are preparing hackathons and innovation challenges for teens. Register your
                  interest and we will let you know as soon as registration opens.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button asChild className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90">
                    <Link to="/contact">Register interest</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-cocoa/30 text-cocoa hover:bg-cocoa/5"
                  >
                    <a href="https://wa.me/254713268806" target="_blank" rel="noreferrer">
                      <MessageCircle className="mr-2 h-4 w-4" />
                      WhatsApp us
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </section>

      {/* What to expect */}
      <section className="bg-cocoa px-4 py-20 text-warm-ivory md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <div className="text-center">
              <Eyebrow dark>What to expect</Eyebrow>
              <h2 className="mt-3 font-heading text-4xl font-bold md:text-5xl">
                A chance to build something real
              </h2>
            </div>
          </FadeIn>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {expectations.map((item, index) => (
              <FadeIn key={item} delay={index * 70}>
                <div className="rounded-2xl border border-warm-ivory/10 bg-warm-ivory/5 p-8 text-center backdrop-blur-sm">
                  <p className="font-heading text-xl font-semibold text-warm-ivory">{item}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

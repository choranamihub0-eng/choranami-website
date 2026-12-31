import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, Cpu, Lightbulb, Rocket, Trophy, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eyebrow } from "@/components/site/eyebrow";
import { FadeIn } from "@/components/site/fade-in";

export const Route = createFileRoute("/learning-hub")({
  component: LearningHubPage,
});

const tracks = [
  {
    icon: Cpu,
    title: "Understand Technology",
    description:
      "Learners explore computers, digital technology, artificial intelligence and how technology works in everyday life.",
  },
  {
    icon: Bot,
    title: "Create with Technology",
    description:
      "Learners use digital tools to develop creative work, explore graphic design, branding and website development.",
  },
  {
    icon: Rocket,
    title: "Innovate with AI",
    description:
      "Learners explore AI applications, develop ideas, solve problems and work towards practical digital projects.",
  },
];

function LearningHubPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-warm-ivory px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-5xl">
          <FadeIn>
            <div className="text-center">
              <Lightbulb className="mx-auto h-10 w-10 text-antique-gold" />
              <h1 className="mt-4 font-heading text-5xl font-bold leading-[1.05] text-cocoa md:text-6xl lg:text-7xl">
                AI for Teens
              </h1>
              <p className="mx-auto mt-4 max-w-3xl text-2xl font-medium text-cocoa/90 md:text-3xl">
                Understand. Create. Innovate.
              </p>
              <p className="mx-auto mt-4 max-w-3xl text-lg text-cocoa/70">
                The ChoraNami Learning Hub is a digital learning platform for young people aged
                13–18. Its current programme, AI for Teens, takes learners from understanding
                technology to building real-world projects with AI.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Learning Tracks */}
      <section className="bg-soft-sand px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <div className="text-center">
              <Eyebrow>Learning Tracks</Eyebrow>
              <h2 className="mt-3 font-heading text-4xl font-bold text-cocoa md:text-5xl lg:text-6xl">
                Three progressive tracks
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/70">
                From digital literacy to AI-powered innovation.
              </p>
            </div>
          </FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {tracks.map((track, index) => (
              <FadeIn key={track.title} delay={index * 80}>
                <Card className="h-full rounded-[2rem] border-border/60 bg-card shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                  <CardHeader>
                    <track.icon className="h-8 w-8 text-antique-gold" />
                    <CardTitle className="font-heading text-xl text-cocoa">{track.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-cocoa/80">{track.description}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Explore the Learning Hub */}
      <section className="px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <div className="grid items-center gap-10 rounded-[2.5rem] bg-card p-8 shadow-lg md:grid-cols-2 md:p-14">
              <div>
                <Eyebrow>Explore</Eyebrow>
                <h2 className="mt-3 font-heading text-4xl font-bold text-cocoa md:text-5xl">
                  The Learning Hub
                </h2>
                <p className="mt-4 text-cocoa/80">
                  The Learning Hub uses modules to organise lessons, resources and practical
                  activities. Each module builds on the last, giving learners time to understand,
                  experiment and create.
                </p>
                <ul className="mt-6 space-y-2 text-cocoa/80">
                  {[
                    "Module-based lessons and resources",
                    "Hands-on activities and projects",
                    "Tracked progress through each module",
                    "Tutor feedback on submissions",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-golden-yellow" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="overflow-hidden rounded-[2rem] border border-border/60 shadow-sm">
                <img
                  src="/images/hero-tech.jpg"
                  alt="Teens exploring technology and AI in the Learning Hub"
                  loading="lazy"
                  className="h-64 w-full object-cover md:h-80"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Hackathons */}
      <section className="bg-cocoa px-4 py-20 text-warm-ivory md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <div className="grid items-center gap-10 rounded-[2.5rem] border border-warm-ivory/10 bg-warm-ivory/5 p-8 backdrop-blur-sm md:grid-cols-2 md:p-14">
              <div>
                <div className="flex items-center gap-2">
                  <Trophy className="h-6 w-6 text-golden-yellow" />
                  <Eyebrow dark>Innovation</Eyebrow>
                </div>
                <h2 className="mt-3 font-heading text-4xl font-bold md:text-5xl">
                  Hackathons & Innovation Challenges
                </h2>
                <p className="mt-4 text-warm-ivory/80">
                  Hackathons and innovation challenges give learners a chance to turn ideas into
                  real-world solutions. Opportunities are open to everyone, not only enrolled
                  learners, so teens can participate even if they are not currently in a paid
                  module.
                </p>
                <Button
                  asChild
                  className="mt-6 bg-golden-yellow text-cocoa hover:bg-golden-yellow/90"
                >
                  <Link to="/hackathons">View hackathons</Link>
                </Button>
              </div>
              <div className="rounded-2xl border border-warm-ivory/10 bg-warm-ivory/5 p-6">
                <h3 className="font-heading text-xl font-semibold text-warm-ivory">
                  What to expect
                </h3>
                <ul className="mt-4 space-y-2 text-warm-ivory/80">
                  {[
                    "Real-world challenge briefs",
                    "Mentor guidance and workshops",
                    "Prizes and portfolio recognition",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-golden-yellow" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Student Projects */}
      <section className="bg-warm-ivory px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-5xl text-center">
          <FadeIn>
            <Users className="mx-auto h-10 w-10 text-antique-gold" />
            <h2 className="mt-4 font-heading text-4xl font-bold text-cocoa md:text-5xl lg:text-6xl">
              Student Projects
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/70">
              A showcase of selected work from learners across the AI for Teens programme. Coming
              soon — watch this space.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Join */}
      <section className="bg-soft-sand px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-4xl">
          <FadeIn>
            <div className="rounded-[2.5rem] bg-card p-10 text-center shadow-xl md:p-14">
              <Eyebrow>Join</Eyebrow>
              <h2 className="mt-3 font-heading text-3xl font-bold text-cocoa md:text-4xl">
                Join the Learning Hub
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-cocoa/80">
                Registration and module enrolment are handled by the ChoraNami team. Send an enquiry
                and we will guide you through the next steps.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="bg-cocoa text-warm-ivory hover:bg-cocoa/90">
                  <Link to="/contact">Enquire about enrolment</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="https://wa.me/254713268806" target="_blank" rel="noreferrer">
                    WhatsApp us
                  </a>
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Lightbulb, Trophy, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import learningEditorial from "@/assets/learning-editorial.jpg";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-warm-ivory px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-5xl text-center">
          <span className="inline-block rounded-full border border-antique-gold/40 bg-antique-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cocoa">
            ChoraNami Learning Hub
          </span>
          <h1 className="mt-6 font-heading text-4xl font-bold leading-tight text-cocoa md:text-6xl">
            AI for Teens: Understand. Create. Innovate.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-cocoa/80 md:text-xl">
            A digital learning platform where young people aged 13–18 explore technology, build
            projects and develop ideas with AI.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-cocoa text-warm-ivory hover:bg-cocoa/90">
              <Link to="/learning-hub">Visit the Learning Hub</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/hackathons">Explore hackathons</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Homepage feature */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-6xl">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-heading text-3xl font-bold text-cocoa md:text-4xl">
                A learning space built for young innovators
              </h2>
              <p className="mt-4 text-cocoa/80">
                The AI for Teens Learning Hub is where learners understand technology, create
                projects, and build with confidence.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Hands-on AI, coding and maker projects",
                  "Learn with peers and mentors",
                  "Showcase work to real audiences",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-cocoa/80">
                    <span className="mt-1 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-antique-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className="mt-8 bg-golden-yellow text-cocoa hover:bg-golden-yellow/90"
              >
                <Link to="/learning-hub">
                  Explore the Learning Hub <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border/60 shadow-sm">
              <img
                src={learningEditorial}
                alt="Teens learning and creating together"
                className="h-64 w-full object-cover md:h-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Learning tracks */}
      <section className="bg-warm-ivory/50 px-4 py-16">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-cocoa">Our Learning Tracks</h2>
            <p className="mx-auto mt-3 max-w-2xl text-cocoa/70">
              Three paths designed to take learners from curious to capable.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Lightbulb,
                title: "Understand AI",
                description:
                  "Build a strong foundation in artificial intelligence, data and responsible tech.",
              },
              {
                icon: BookOpen,
                title: "Create Projects",
                description:
                  "Move from tutorials to original projects you can share and iterate on.",
              },
              {
                icon: Trophy,
                title: "Lead & Innovate",
                description: "Develop leadership skills by launching ideas and guiding others.",
              },
            ].map((track) => (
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
        </div>
      </section>

      {/* Hackathons */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-6xl">
          <div className="rounded-2xl border border-border/60 bg-card p-8 md:p-12">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="font-heading text-3xl font-bold text-cocoa">
                  Hackathons & Innovation Challenges
                </h2>
                <p className="mt-3 text-cocoa/80">
                  Upcoming opportunities for teens to learn, create, participate and innovate. See
                  what is open now.
                </p>
              </div>
              <Button asChild size="lg" className="bg-cocoa text-warm-ivory hover:bg-cocoa/90">
                <Link to="/hackathons">View opportunities</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Student projects */}
      <section className="bg-warm-ivory/50 px-4 py-16">
        <div className="container mx-auto max-w-6xl text-center">
          <Users className="mx-auto h-10 w-10 text-antique-gold" />
          <h2 className="mt-4 font-heading text-3xl font-bold text-cocoa">Student Projects</h2>
          <p className="mx-auto mt-3 max-w-2xl text-cocoa/70">
            A showcase of selected work from our community. Coming soon — watch this space.
          </p>
        </div>
      </section>

      {/* Join */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="font-heading text-3xl font-bold text-cocoa md:text-4xl">
            Join the Learning Hub
          </h2>
          <p className="mt-4 text-cocoa/80">
            Register your interest and be the first to know about new programmes, hackathons and
            events.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90"
            >
              <Link to="/contact">Join now</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="https://wa.me/27713268806" target="_blank" rel="noreferrer">
                WhatsApp us
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

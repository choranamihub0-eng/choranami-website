import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, BookOpen, CheckCircle, Cpu, Lightbulb, Lock, Rocket, Trophy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/learning-hub")({
  component: LearningHubPage,
});

const tracks = [
  {
    step: "01",
    icon: Cpu,
    title: "Understand Technology",
    description:
      "Learners explore computers, digital technology, artificial intelligence and how technology works in everyday life.",
  },
  {
    step: "02",
    icon: Bot,
    title: "Create with Technology",
    description:
      "Learners use digital tools to develop creative work, explore graphic design, branding and website development.",
  },
  {
    step: "03",
    icon: Rocket,
    title: "Innovate with AI",
    description:
      "Learners explore AI applications, develop ideas, solve problems and work towards practical digital projects.",
  },
];

const journeySteps = [
  {
    icon: Lightbulb,
    title: "Enquire",
    description: "Learners or guardians express interest and tell us a little about their goals.",
  },
  {
    icon: CheckCircle,
    title: "Register",
    description: "A place is reserved and the learner is set up on the platform.",
  },
  {
    icon: Lock,
    title: "Access",
    description: "Module access is confirmed once everything is in place.",
  },
  {
    icon: BookOpen,
    title: "Learn",
    description: "Learners work through lessons, complete activities and submit projects.",
  },
];

function LearningHubPage() {
  return (
    <div className="flex flex-col px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-5xl">
        {/* Hero */}
        <div className="text-center">
          <Lightbulb className="mx-auto h-10 w-10 text-antique-gold" />
          <h1 className="mt-4 font-heading text-4xl font-bold text-cocoa md:text-5xl">
            AI for Teens
          </h1>
          <p className="mt-3 font-heading text-2xl font-semibold text-cocoa">
            Understand. Create. Innovate.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-cocoa/80">
            The ChoraNami Learning Hub is a digital learning platform for young people aged 13–18.
            Its current programme is AI for Teens.
          </p>
        </div>

        {/* About */}
        <section className="mt-16 rounded-2xl border border-border/60 bg-card p-8 md:p-12">
          <div className="grid items-start gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-heading text-3xl font-bold text-cocoa">About the programme</h2>
              <p className="mt-4 text-cocoa/80">
                AI for Teens is a module-based programme that takes learners from understanding how
                technology works to creating real projects with AI.
              </p>
            </div>
            <div className="space-y-4 text-cocoa/80">
              <p>
                <strong className="text-cocoa">Who it is for:</strong> Learners aged 13–18. No prior
                coding or tech experience is needed for Track 1.
              </p>
              <p>
                <strong className="text-cocoa">What it covers:</strong> Three progressive learning
                tracks supported by modules, lessons and practical projects.
              </p>
              <p>
                <strong className="text-cocoa">How it works:</strong> Learners progress through
                modules at their own pace, supported by tutors and reviewers.
              </p>
            </div>
          </div>
        </section>

        {/* Three tracks */}
        <section className="mt-16">
          <h2 className="text-center font-heading text-3xl font-bold text-cocoa">
            Three learning tracks
          </h2>
          <div className="mt-10 grid gap-6">
            {tracks.map((track) => (
              <Card key={track.title} className="border-border/60 bg-card">
                <CardHeader>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-antique-gold/40 bg-antique-gold/10 font-heading text-sm font-semibold text-cocoa">
                      {track.step}
                    </span>
                    <track.icon className="h-6 w-6 text-antique-gold" />
                    <CardTitle className="font-heading text-xl text-cocoa">{track.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-cocoa/80">{track.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Learning journey */}
        <section className="mt-16 rounded-2xl border border-border/60 bg-card p-8 md:p-12">
          <h2 className="font-heading text-3xl font-bold text-cocoa">
            How the learning journey works
          </h2>
          <p className="mt-3 text-cocoa/80">
            Modules contain lessons, resources, practical activities and project submissions.
            Progress is tracked as learners complete each part.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {journeySteps.map((step) => (
              <div key={step.title} className="rounded-xl bg-warm-ivory/40 p-5">
                <step.icon className="h-7 w-7 text-antique-gold" />
                <h3 className="mt-3 font-heading text-lg font-semibold text-cocoa">{step.title}</h3>
                <p className="mt-2 text-sm text-cocoa/80">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-16">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="font-heading text-3xl font-bold text-cocoa">
                Projects and practical learning
              </h2>
              <p className="mt-4 text-cocoa/80">
                Learners apply what they study through practical activities and project submissions.
                Work is reviewed so learners receive clear feedback and know how to improve.
              </p>
              <ul className="mt-6 space-y-2 text-cocoa/80">
                {[
                  "Hands-on activities linked to each module",
                  "Project submissions with feedback",
                  "Progress tracking through completed lessons",
                  "Learning resources for each topic",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-golden-yellow" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border/60 bg-card p-8">
              <h3 className="font-heading text-xl font-semibold text-cocoa">
                Hackathons & challenges
              </h3>
              <p className="mt-2 text-sm text-cocoa/80">
                Innovation opportunities are open to everyone, whether enrolled or not. See upcoming
                hackathons and challenges on the Hackathons page.
              </p>
              <Button asChild className="mt-4 bg-cocoa text-warm-ivory hover:bg-cocoa/90">
                <Link to="/hackathons">View hackathons</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Hackathons banner */}
        <section className="mt-16 rounded-2xl border border-border/60 bg-cocoa p-8 text-warm-ivory md:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="flex items-center gap-2">
                <Trophy className="h-6 w-6 text-golden-yellow" />
                <span className="text-sm font-semibold uppercase tracking-wider text-golden-yellow">
                  Innovation
                </span>
              </div>
              <h2 className="mt-3 font-heading text-3xl font-bold">Join a hackathon</h2>
              <p className="mt-3 text-warm-ivory/80">
                Hackathons, innovation challenges and project opportunities are a visible part of
                the Learning Hub. Discover what is open now.
              </p>
            </div>
            <Button asChild className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90">
              <Link to="/hackathons">Explore opportunities</Link>
            </Button>
          </div>
        </section>

        {/* Enrolment CTA */}
        <section className="mt-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-cocoa md:text-4xl">
            Join the Learning Hub
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-cocoa/80">
            Registration and module enrolment are handled by the ChoraNami team. Send an enquiry and
            we will guide you through the next steps.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-cocoa text-warm-ivory hover:bg-cocoa/90">
              <Link to="/contact">Enquire about enrolment</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/hackathons">Explore hackathons</Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}

import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Bot,
  Brush,
  Gem,
  Mail,
  MessageCircle,
  Palette,
  PartyPopper,
  Scissors,
  Spool,
  Store,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/site/contact-form";
import { Logo } from "@/components/site/logo";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-warm-ivory px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-5xl text-center">
          <Logo className="mx-auto h-24 md:h-32" fallbackClassName="text-5xl md:text-6xl" />
          <h1 className="mt-6 font-heading text-5xl font-bold text-cocoa md:text-6xl lg:text-7xl">
            Let's create together
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-cocoa/80 md:text-xl">
            A Kenyan creative learning and entrepreneurship brand using art, crafts, design and
            technology to help children, teenagers and adults discover their creativity, develop
            practical skills and turn ideas into creations.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90"
            >
              <Link to="/clubs">Explore ChoraNami</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* What ChoraNami does */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-cocoa md:text-4xl">
              What ChoraNami does
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-cocoa/70">
              Four connected spaces for creativity, learning and entrepreneurship.
            </p>
          </div>

          <div className="mt-10 grid auto-rows-[minmax(10rem,auto)] gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Clubs — large */}
            <Link
              to="/clubs"
              className="group relative overflow-hidden rounded-3xl bg-cocoa p-8 text-warm-ivory transition-transform hover:-translate-y-1 md:col-span-2 md:row-span-2"
            >
              <Brush className="h-10 w-10 text-golden-yellow" />
              <h3 className="mt-4 font-heading text-2xl font-bold md:text-3xl">Clubs</h3>
              <p className="mt-2 max-w-sm text-warm-ivory/80">
                Art, Fashion, Crochet and AI for Teens — weekly creative spaces for young people.
              </p>
              <span className="absolute bottom-6 right-6 rounded-full bg-golden-yellow px-4 py-2 text-sm font-semibold text-cocoa opacity-0 transition-opacity group-hover:opacity-100">
                Explore clubs
              </span>
            </Link>

            {/* ChoraNami Made */}
            <Link
              to="/choranami-made"
              className="group relative overflow-hidden rounded-3xl bg-card p-6 text-cocoa ring-1 ring-border/60 transition-transform hover:-translate-y-1 lg:col-span-1"
            >
              <Store className="h-8 w-8 text-antique-gold" />
              <h3 className="mt-3 font-heading text-xl font-bold">ChoraNami Made</h3>
              <p className="mt-2 text-sm text-cocoa/80">
                A curated marketplace for young creators.
              </p>
            </Link>

            {/* ChoraNami Studio */}
            <Link
              to="/choranami-studio"
              className="group relative overflow-hidden rounded-3xl bg-card p-6 text-cocoa ring-1 ring-border/60 transition-transform hover:-translate-y-1 lg:col-span-1"
            >
              <Palette className="h-8 w-8 text-antique-gold" />
              <h3 className="mt-3 font-heading text-xl font-bold">ChoraNami Studio</h3>
              <p className="mt-2 text-sm text-cocoa/80">ChoraNami's own creative products.</p>
            </Link>

            {/* AI for Teens Learning Hub */}
            <Link
              to="/learning-hub"
              className="group flex flex-col justify-between rounded-3xl bg-warm-ivory/50 p-6 text-cocoa ring-1 ring-border/60 transition-transform hover:-translate-y-1 md:col-span-2 lg:col-span-2"
            >
              <div>
                <Bot className="h-8 w-8 text-antique-gold" />
                <h3 className="mt-3 font-heading text-xl font-bold">AI for Teens Learning Hub</h3>
                <p className="mt-2 text-cocoa/80">
                  Technology and AI education for teenagers. Visit the Learning Hub to learn more.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center text-sm font-semibold text-antique-gold group-hover:underline">
                Visit the Learning Hub
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Clubs & programmes highlight */}
      <section className="bg-warm-ivory/50 px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-cocoa md:text-4xl">
              Clubs & programmes
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-cocoa/70">
              Hands-on creative programmes for every interest and age group.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Palette,
                title: "Art Club",
                description: "Drawing, painting, pottery, beading and embroidery.",
              },
              {
                icon: Scissors,
                title: "Fashion & Design Club",
                description: "Think it. Design it. Make it.",
              },
              {
                icon: Spool,
                title: "Crochet Club",
                description: "Learn stitches, follow patterns and create handmade pieces.",
              },
              {
                icon: PartyPopper,
                title: "Party Boom",
                description: "Creative parties filled with art, crafts and memorable making.",
              },
              {
                icon: Users,
                title: "Artogether",
                description: "Group creative experiences for teams, families and communities.",
              },
              {
                icon: Gem,
                title: "Beading Club",
                description: "Create beaded accessories and decorative bead art.",
              },
            ].map((club) => (
              <div
                key={club.title}
                className="rounded-3xl bg-card p-6 ring-1 ring-border/60 transition-transform hover:-translate-y-1"
              >
                <club.icon className="h-8 w-8 text-antique-gold" />
                <h3 className="mt-4 font-heading text-xl font-bold text-cocoa">{club.title}</h3>
                <p className="mt-2 text-cocoa/80">{club.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For schools */}
      <section className="bg-cocoa px-4 py-16 text-warm-ivory md:py-24">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold md:text-4xl">For schools</h2>
            <p className="mx-auto mt-3 max-w-2xl text-warm-ivory/80">
              Bring practical creativity into the school week.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Weekly practical clubs",
              "10 lessons per term",
              "Materials and aprons provided",
              "End-of-term reporting",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-warm-ivory/10 bg-warm-ivory/5 p-6 text-center"
              >
                <p className="font-medium text-warm-ivory">{item}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button
              asChild
              size="lg"
              className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90"
            >
              <Link to="/contact">Bring ChoraNami to your school</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why ChoraNami */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-cocoa md:text-4xl">
              Why ChoraNami
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-cocoa/70">
              Creativity is a skill. We help people grow it.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Confidence",
                description: "Learners gain the confidence to try, make mistakes and try again.",
              },
              {
                title: "Practical skills",
                description:
                  "Every programme teaches techniques and habits that can be used again and again.",
              },
              {
                title: "Opportunities to create",
                description:
                  "Space, tools and guidance to imagine, create and build something of their own.",
              },
            ].map((reason) => (
              <div
                key={reason.title}
                className="rounded-3xl bg-warm-ivory/50 p-8 text-center ring-1 ring-border/60"
              >
                <h3 className="font-heading text-2xl font-bold text-cocoa">{reason.title}</h3>
                <p className="mt-3 text-cocoa/80">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-warm-ivory/50 px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-cocoa md:text-4xl">Get in touch</h2>
            <p className="mx-auto mt-3 max-w-2xl text-cocoa/70">
              Send an enquiry, or reach out directly via email or WhatsApp.
            </p>
          </div>
          <div className="mt-10">
            <ContactForm initialTab="enquire" showTabs={false} />
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <a
              href="mailto:choranamihub0@gmail.com"
              className="flex items-center justify-center gap-3 rounded-3xl border border-border/60 bg-card p-6 text-cocoa transition-colors hover:bg-warm-ivory"
            >
              <Mail className="h-6 w-6 text-antique-gold" />
              <div className="text-center">
                <p className="font-semibold">Email us</p>
                <p className="text-sm text-cocoa/70">choranamihub0@gmail.com</p>
              </div>
            </a>
            <a
              href="https://wa.me/254713268806"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 rounded-3xl border border-border/60 bg-card p-6 text-cocoa transition-colors hover:bg-warm-ivory"
            >
              <MessageCircle className="h-6 w-6 text-antique-gold" />
              <div className="text-center">
                <p className="font-semibold">WhatsApp us</p>
                <p className="text-sm text-cocoa/70">0713 268 806</p>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

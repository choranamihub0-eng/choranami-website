import { createFileRoute, Link } from "@tanstack/react-router";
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
import { Eyebrow } from "@/components/site/eyebrow";
import { FadeIn } from "@/components/site/fade-in";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const whatWeDoTiles = [
  {
    to: "/clubs",
    title: "Clubs",
    description:
      "Art, Fashion, Crochet and AI for Teens — weekly creative spaces for young people.",
    image: "/images/tile-clubs.jpg",
    size: "large",
  },
  {
    to: "/choranami-made",
    title: "ChoraNami Made",
    description: "A curated marketplace for young creators.",
    image: "/images/tile-made.jpg",
    size: "small",
  },
  {
    to: "/choranami-studio",
    title: "ChoraNami Studio",
    description: "ChoraNami's own creative products.",
    image: "/images/tile-studio.jpg",
    size: "small",
  },
  {
    to: "/learning-hub",
    title: "AI for Teens Learning Hub",
    description: "Technology and AI education for teenagers. Visit the Learning Hub to learn more.",
    image: "/images/tile-learning.jpg",
    size: "wide",
  },
];

const heroImages = {
  art: "/images/hero-art.jpg",
  fashion: "/images/hero-fashion.jpg",
  tech: "/images/hero-tech.jpg",
  crochet: "/images/hero-crochet.jpg",
};

const clubHighlights = [
  {
    icon: Palette,
    title: "Art Club",
    description: "Drawing, painting, pottery, beading and embroidery.",
    image: "/images/clubs-art.jpg",
  },
  {
    icon: Scissors,
    title: "Fashion & Design Club",
    description: "Think it. Design it. Make it.",
    image: "/images/clubs-fashion.jpg",
  },
  {
    icon: Spool,
    title: "Crochet Club",
    description: "Learn stitches, follow patterns and create handmade pieces.",
    image: "/images/clubs-crochet.jpg",
  },
  {
    icon: PartyPopper,
    title: "Party Boom",
    description: "Creative parties filled with art, crafts and memorable making.",
    image: "/images/clubs-party.jpg",
  },
  {
    icon: Users,
    title: "Artogether",
    description: "Group creative experiences for teams, families and communities.",
    image: "/images/clubs-artogether.jpg",
  },
  {
    icon: Gem,
    title: "Beading Club",
    description: "Create beaded accessories and decorative bead art.",
    image: "/images/clubs-beading.jpg",
  },
];

function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-warm-ivory px-4 py-20 md:py-28">
        {/* Gold paint-splash texture */}
        <div
          className="pointer-events-none absolute inset-0 -right-1/4 -top-1/4 opacity-60 mix-blend-multiply"
          style={{
            backgroundImage: "url(/images/gold-splash.svg)",
            backgroundSize: "70%",
            backgroundPosition: "top right",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div className="container relative mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left: copy */}
            <FadeIn direction="left">
              <div className="text-center lg:text-left">
                <h1 className="font-heading text-5xl font-bold leading-[1.05] text-cocoa md:text-6xl lg:text-7xl">
                  Let's create together
                </h1>
                <p className="mx-auto mt-6 max-w-xl text-lg text-cocoa/80 md:text-xl lg:mx-0">
                  A Kenyan creative learning and entrepreneurship brand using art, crafts, design
                  and technology to help children, teenagers and adults discover their creativity,
                  develop practical skills and turn ideas into creations.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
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
            </FadeIn>

            {/* Right: image collage */}
            <FadeIn direction="right" delay={150}>
              <div className="grid grid-cols-2 gap-4 md:gap-5">
                <div className="row-span-2 overflow-hidden rounded-[2rem] shadow-xl">
                  <img
                    src={heroImages.art}
                    alt="African children painting and making art in a bright studio"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="overflow-hidden rounded-[2rem] shadow-xl">
                  <img
                    src={heroImages.fashion}
                    alt="Teens and adults sketching fashion designs in a creative workshop"
                    className="h-48 w-full object-cover transition-transform duration-700 hover:scale-105 md:h-56"
                  />
                </div>
                <div className="overflow-hidden rounded-[2rem] shadow-xl">
                  <img
                    src={heroImages.tech}
                    alt="Teens learning technology and AI on laptops with a mentor"
                    className="h-48 w-full object-cover transition-transform duration-700 hover:scale-105 md:h-56"
                  />
                </div>
                <div className="col-span-2 overflow-hidden rounded-[2rem] shadow-xl">
                  <img
                    src={heroImages.crochet}
                    alt="Hands crocheting with warm coloured yarn and wooden hooks"
                    className="h-40 w-full object-cover transition-transform duration-700 hover:scale-105 md:h-48"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* What ChoraNami does */}
      <section className="bg-soft-sand px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <div className="text-center">
              <Eyebrow>What we do</Eyebrow>
              <h2 className="mt-3 font-heading text-4xl font-bold text-cocoa md:text-5xl lg:text-6xl">
                Four connected spaces
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/70">
                Creativity, learning and entrepreneurship under one warm Kenyan brand.
              </p>
            </div>
          </FadeIn>

          <div className="mt-12 grid auto-rows-[minmax(12rem,auto)] gap-5 md:grid-cols-2 lg:grid-cols-4">
            {whatWeDoTiles.map((tile, index) => (
              <FadeIn key={tile.title} delay={index * 80}>
                <Link
                  to={tile.to}
                  className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-[2.5rem] p-7 text-warm-ivory shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                    tile.size === "large"
                      ? "md:col-span-2 md:row-span-2"
                      : tile.size === "wide"
                        ? "md:col-span-2"
                        : ""
                  }`}
                >
                  <img
                    src={tile.image}
                    alt={`${tile.title} preview`}
                    loading="lazy"
                    className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-cocoa/90 via-cocoa/40 to-transparent" />
                  <h3
                    className={`font-heading font-bold ${
                      tile.size === "large" ? "text-3xl md:text-4xl" : "text-2xl"
                    }`}
                  >
                    {tile.title}
                  </h3>
                  <p
                    className={`mt-2 max-w-xs text-warm-ivory/85 ${
                      tile.size === "large" ? "text-base" : "text-sm"
                    }`}
                  >
                    {tile.description}
                  </p>
                  {tile.size === "wide" && (
                    <span className="mt-4 inline-flex items-center text-sm font-semibold text-golden-yellow group-hover:underline">
                      Visit the Learning Hub
                    </span>
                  )}
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Clubs & programmes */}
      <section className="px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <div className="text-center">
              <Eyebrow>Clubs & programmes</Eyebrow>
              <h2 className="mt-3 font-heading text-4xl font-bold text-cocoa md:text-5xl lg:text-6xl">
                Hands-on creative programmes
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/70">
                A programme for every interest, age group and pace.
              </p>
            </div>
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {clubHighlights.map((club, index) => (
              <FadeIn key={club.title} delay={index * 60}>
                <div className="group overflow-hidden rounded-[2rem] bg-card shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                  <div className="h-48 overflow-hidden">
                    <img
                      src={club.image}
                      alt={club.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <club.icon className="h-8 w-8 text-antique-gold" />
                    <h3 className="mt-4 font-heading text-xl font-bold text-cocoa">{club.title}</h3>
                    <p className="mt-2 text-cocoa/80">{club.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* For schools */}
      <section className="bg-cocoa px-4 py-20 text-warm-ivory md:py-28">
        <div className="container mx-auto max-w-5xl">
          <FadeIn>
            <div className="text-center">
              <Eyebrow dark>For schools</Eyebrow>
              <h2 className="mt-3 font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
                Bring creativity into the school week
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-warm-ivory/80">
                Practical clubs that fit the school calendar and keep learners engaged.
              </p>
            </div>
          </FadeIn>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Weekly practical clubs",
              "10 lessons per term",
              "Materials and aprons provided",
              "End-of-term reporting",
            ].map((item, index) => (
              <FadeIn key={item} delay={index * 60}>
                <div className="rounded-2xl border border-warm-ivory/10 bg-warm-ivory/5 p-6 text-center backdrop-blur-sm">
                  <p className="font-heading text-lg font-semibold text-warm-ivory">{item}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={300}>
            <div className="mt-12 text-center">
              <Button
                asChild
                size="lg"
                className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90"
              >
                <Link to="/contact">Bring ChoraNami to your school</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Why ChoraNami */}
      <section className="bg-soft-sand px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-5xl">
          <FadeIn>
            <div className="text-center">
              <Eyebrow>Why ChoraNami</Eyebrow>
              <h2 className="mt-3 font-heading text-4xl font-bold text-cocoa md:text-5xl lg:text-6xl">
                Creativity is a skill
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/70">
                We help people of all ages grow it.
              </p>
            </div>
          </FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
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
            ].map((reason, index) => (
              <FadeIn key={reason.title} delay={index * 80}>
                <div className="rounded-[2.5rem] bg-warm-ivory p-10 text-center shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                  <h3 className="font-heading text-3xl font-bold text-cocoa">{reason.title}</h3>
                  <p className="mt-4 text-cocoa/80">{reason.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-warm-ivory px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-4xl">
          <FadeIn>
            <div className="text-center">
              <Eyebrow>Get in touch</Eyebrow>
              <h2 className="mt-3 font-heading text-4xl font-bold text-cocoa md:text-5xl lg:text-6xl">
                Start a conversation
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/70">
                Send an enquiry, or reach out directly via email or WhatsApp.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="mt-10">
              <ContactForm initialTab="enquire" showTabs={false} />
            </div>
          </FadeIn>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <FadeIn delay={200}>
              <a
                href="mailto:choranamihub0@gmail.com"
                className="flex items-center justify-center gap-4 rounded-[2rem] border border-border/60 bg-card p-6 text-cocoa shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-md"
              >
                <Mail className="h-7 w-7 text-antique-gold" />
                <div className="text-center">
                  <p className="font-heading text-lg font-semibold">Email us</p>
                  <p className="text-sm text-cocoa/70">choranamihub0@gmail.com</p>
                </div>
              </a>
            </FadeIn>
            <FadeIn delay={280}>
              <a
                href="https://wa.me/254713268806"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-4 rounded-[2rem] border border-border/60 bg-card p-6 text-cocoa shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-md"
              >
                <MessageCircle className="h-7 w-7 text-antique-gold" />
                <div className="text-center">
                  <p className="font-heading text-lg font-semibold">WhatsApp us</p>
                  <p className="text-sm text-cocoa/70">0713 268 806</p>
                </div>
              </a>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}

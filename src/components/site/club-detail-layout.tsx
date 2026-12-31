import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/site/eyebrow";
import { FadeIn } from "@/components/site/fade-in";

interface ClubDetailLayoutProps {
  icon: React.ElementType;
  title: string;
  tagline: string;
  description: string;
  image?: string;
  children: React.ReactNode;
}

export function ClubDetailLayout({
  icon: Icon,
  title,
  tagline,
  description,
  image = "/images/clubs-art.jpg",
  children,
}: ClubDetailLayoutProps) {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-warm-ivory px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-5xl">
          <FadeIn>
            <div className="mb-6 text-sm text-muted-foreground">
              <Link to="/clubs" className="hover:text-cocoa">
                ← ChoraNami Clubs
              </Link>
            </div>
            <div className="text-center">
              <Icon className="mx-auto h-10 w-10 text-antique-gold" />
              <Eyebrow className="mt-6">ChoraNami Clubs</Eyebrow>
              <h1 className="mt-3 font-heading text-5xl font-bold leading-[1.05] text-cocoa md:text-6xl lg:text-7xl">
                {title}
              </h1>
              <p className="mt-3 font-heading text-2xl font-semibold text-cocoa/90 md:text-3xl">
                {tagline}
              </p>
              <p className="mx-auto mt-6 max-w-3xl text-lg text-cocoa/70">{description}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Image */}
      <section className="bg-soft-sand px-4 py-12 md:py-16">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <div className="overflow-hidden rounded-[2.5rem] shadow-2xl">
              <img
                src={image}
                alt={`${title} creative session`}
                loading="lazy"
                className="h-64 w-full object-cover md:h-80 lg:h-96"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Content */}
      <section className="px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-6xl">
          {children}
          <FadeIn delay={200}>
            <div className="mt-16 text-center">
              <Button
                asChild
                size="lg"
                className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90"
              >
                <Link to="/contact">Enquire about {title}</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

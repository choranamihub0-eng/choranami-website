import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Camera,
  HeartHandshake,
  Package,
  ShoppingBag,
  Sparkles,
  Store,
  UserCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eyebrow } from "@/components/site/eyebrow";
import { FadeIn } from "@/components/site/fade-in";

export const Route = createFileRoute("/choranami-made")({
  component: ChoranamiMadePage,
});

const offerItems = [
  {
    icon: Store,
    title: "A marketplace for young creators",
    description:
      "A dedicated space where teen and youth-made products can be discovered and purchased.",
  },
  {
    icon: UserCircle,
    title: "Creator profiles",
    description:
      "Each maker gets a profile to introduce themselves and share their creative journey.",
  },
  {
    icon: Package,
    title: "Product listings",
    description: "Clear product descriptions and photographs help customers understand every item.",
  },
  {
    icon: Sparkles,
    title: "Maker's Story",
    description:
      "A feature for creators to share the inspiration, process and meaning behind each creation.",
  },
  {
    icon: ShoppingBag,
    title: "Shopping experience",
    description:
      "Customers can browse listings, learn about makers and support young creative talent.",
  },
  {
    icon: HeartHandshake,
    title: "Entrepreneurial skills",
    description:
      "Young creators gain practical experience in pricing, presentation, sales and customer service.",
  },
];

const howItWorks = [
  "A young creator is represented through a guardian-managed account.",
  "The creator's products are submitted for approval.",
  "ChoraNami reviews and approves creator accounts and listings.",
  "Approved products appear in the marketplace.",
  "Customers browse and purchase creations.",
];

function ChoranamiMadePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-warm-ivory px-4 py-20 md:py-28">
        <div
          className="pointer-events-none absolute -right-1/4 -top-1/4 opacity-50 mix-blend-multiply"
          style={{
            backgroundImage: "url(/images/gold-splash.svg)",
            backgroundSize: "60%",
            backgroundPosition: "top right",
            backgroundRepeat: "no-repeat",
            width: "100%",
            height: "100%",
          }}
        />
        <div className="container relative mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn direction="left">
              <div className="text-center lg:text-left">
                <Store className="mx-auto h-10 w-10 text-antique-gold lg:mx-0" />
                <h1 className="mt-4 font-heading text-5xl font-bold leading-[1.05] text-cocoa md:text-6xl lg:text-7xl">
                  ChoraNami Made
                </h1>
                <p className="mt-4 text-2xl font-medium text-cocoa/90 md:text-3xl">
                  The Young Creators Marketplace
                </p>
                <p className="mx-auto mt-4 max-w-xl text-lg text-cocoa/70 lg:mx-0">
                  Made with imagination. Made by young creators.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
                  <Button asChild className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90">
                    <Link to="/contact">Apply to sell</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <a href="https://wa.me/254713268806" target="_blank" rel="noreferrer">
                      WhatsApp us
                    </a>
                  </Button>
                </div>
              </div>
            </FadeIn>
            <FadeIn direction="right" delay={150}>
              <div className="overflow-hidden rounded-[2.5rem] shadow-2xl">
                <img
                  src="/images/made-hero.jpg"
                  alt="Young creators' handmade work"
                  className="h-80 w-full object-cover transition-transform duration-700 hover:scale-105 md:h-[28rem]"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Purpose */}
      <section className="bg-soft-sand px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <div className="rounded-[2.5rem] bg-card p-8 shadow-lg md:p-14">
              <Eyebrow>Purpose</Eyebrow>
              <p className="mt-4 max-w-3xl text-xl leading-relaxed text-cocoa/80">
                ChoraNami Made gives young creators a platform to showcase and sell their handmade
                creations. It connects young talent with customers who appreciate original, handmade
                products.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* What it offers */}
      <section className="px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <div className="text-center">
              <Eyebrow>What it offers</Eyebrow>
              <h2 className="mt-3 font-heading text-4xl font-bold text-cocoa md:text-5xl lg:text-6xl">
                Everything a maker needs
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/70">
                Turn a creative passion into a real marketplace presence.
              </p>
            </div>
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {offerItems.map((item, index) => (
              <FadeIn key={item.title} delay={index * 60}>
                <Card className="h-full rounded-[2rem] border-border/60 bg-card shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                  <CardHeader>
                    <item.icon className="h-8 w-8 text-antique-gold" />
                    <CardTitle className="font-heading text-xl text-cocoa">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-cocoa/80">{item.description}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-warm-ivory px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <div className="text-center">
              <Eyebrow>Product categories</Eyebrow>
              <h2 className="mt-3 font-heading text-4xl font-bold text-cocoa md:text-5xl lg:text-6xl">
                Starting with two focus areas
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/70">Room to grow.</p>
            </div>
          </FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <FadeIn delay={80}>
              <div className="rounded-[2.5rem] bg-card p-8 shadow-md md:p-10">
                <Camera className="h-8 w-8 text-antique-gold" />
                <h3 className="mt-4 font-heading text-2xl font-bold text-cocoa">
                  Initial categories
                </h3>
                <ul className="mt-6 space-y-3 text-cocoa/80">
                  {["Textile and fabric art", "Beaded creations"].map((category) => (
                    <li key={category} className="flex items-start gap-3">
                      <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-antique-gold" />
                      {category}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={160}>
              <div className="rounded-[2.5rem] bg-card p-8 shadow-md md:p-10">
                <Sparkles className="h-8 w-8 text-antique-gold" />
                <h3 className="mt-4 font-heading text-2xl font-bold text-cocoa">
                  Potential future categories
                </h3>
                <ul className="mt-6 space-y-3 text-cocoa/80">
                  {[
                    "Crochet and fibre art",
                    "Art and pottery",
                    "Original artwork",
                    "Other creative products",
                  ].map((category) => (
                    <li key={category} className="flex items-start gap-3">
                      <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-antique-gold" />
                      {category}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-cocoa/60">
                  Creative supplies are a possible future addition, not an active launch category.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-cocoa px-4 py-20 text-warm-ivory md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <div className="text-center">
              <Eyebrow dark>How it works</Eyebrow>
              <h2 className="mt-3 font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
                From idea to marketplace
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-warm-ivory/80">
                A simple, guardian-supported path.
              </p>
            </div>
          </FadeIn>
          <ol className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2 lg:grid-cols-3">
            {howItWorks.map((step, index) => (
              <FadeIn key={index} delay={index * 60}>
                <li className="flex gap-4 rounded-2xl border border-warm-ivory/10 bg-warm-ivory/5 p-6 backdrop-blur-sm">
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-golden-yellow font-heading text-sm font-bold text-cocoa">
                    {index + 1}
                  </span>
                  <p className="text-warm-ivory/90">{step}</p>
                </li>
              </FadeIn>
            ))}
          </ol>
        </div>
      </section>

      {/* Revenue share */}
      <section className="bg-soft-sand px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-4xl">
          <FadeIn>
            <div className="rounded-[2.5rem] bg-card p-10 text-center shadow-lg md:p-14">
              <Eyebrow>Revenue sharing</Eyebrow>
              <p className="mx-auto mt-4 max-w-2xl text-xl text-cocoa/80">
                Proposed split: <span className="font-semibold text-cocoa">95% to the creator</span>{" "}
                and <span className="font-semibold text-cocoa">5% to ChoraNami</span>, subject to
                final transaction, refund, delivery and payout arrangements.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-warm-ivory px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-4xl">
          <FadeIn>
            <div className="rounded-[2.5rem] bg-card p-10 text-center shadow-xl md:p-14">
              <h2 className="font-heading text-3xl font-bold text-cocoa md:text-4xl">
                Become a ChoraNami Maker
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-cocoa/80">
                Are you a young creator, or do you represent one? Tell us what you make and we will
                be in touch.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button asChild className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90">
                  <Link to="/contact">Apply to sell</Link>
                </Button>
                <Button asChild variant="outline">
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

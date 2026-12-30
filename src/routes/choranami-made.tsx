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

export const Route = createFileRoute("/choranami-made")({
  component: ChoranamiMadePage,
});

function ChoranamiMadePage() {
  return (
    <div className="flex flex-col px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-6xl">
        {/* Hero */}
        <div className="text-center">
          <Store className="mx-auto h-10 w-10 text-antique-gold" />
          <h1 className="mt-4 font-heading text-4xl font-bold text-cocoa md:text-5xl lg:text-6xl">
            ChoraNami Made
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-xl font-medium text-cocoa/90 md:text-2xl">
            The Young Creators Marketplace
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-cocoa/70">
            Made with imagination. Made by young creators.
          </p>
        </div>

        {/* Purpose */}
        <section className="mt-16 rounded-2xl border border-border/60 bg-card p-8 md:p-12">
          <h2 className="font-heading text-2xl font-bold text-cocoa md:text-3xl">Purpose</h2>
          <p className="mt-4 max-w-3xl text-cocoa/80">
            ChoraNami Made gives young creators a platform to showcase and sell their handmade
            creations. It connects young talent with customers who appreciate original, handmade
            products.
          </p>
        </section>

        {/* What it offers */}
        <section className="mt-16">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-cocoa">What it offers</h2>
            <p className="mx-auto mt-3 max-w-2xl text-cocoa/70">
              Everything a young maker needs to turn a creative passion into a real marketplace
              presence.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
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
                description:
                  "Clear product descriptions and photographs help customers understand every item.",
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
            ].map((item) => (
              <Card key={item.title} className="border-border/60 bg-card">
                <CardHeader>
                  <item.icon className="h-8 w-8 text-antique-gold" />
                  <CardTitle className="font-heading text-xl text-cocoa">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-cocoa/80">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="mt-16">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-cocoa">Product categories</h2>
            <p className="mx-auto mt-3 max-w-2xl text-cocoa/70">
              Starting with two focus areas and room to grow.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border/60 bg-card p-8">
              <Camera className="h-8 w-8 text-antique-gold" />
              <h3 className="mt-4 font-heading text-xl font-bold text-cocoa">Initial categories</h3>
              <ul className="mt-4 space-y-2 text-cocoa/80">
                <li className="flex items-start gap-3">
                  <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-antique-gold" />
                  Textile and fabric art
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-antique-gold" />
                  Beaded creations
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-border/60 bg-card p-8">
              <Sparkles className="h-8 w-8 text-antique-gold" />
              <h3 className="mt-4 font-heading text-xl font-bold text-cocoa">
                Potential future categories
              </h3>
              <ul className="mt-4 space-y-2 text-cocoa/80">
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
              <p className="mt-4 text-sm text-cocoa/60">
                Creative supplies are a possible future addition, not an active launch category.
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="mt-16 bg-warm-ivory/50 px-4 py-12 md:rounded-2xl md:px-12">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-cocoa">How it works</h2>
            <p className="mx-auto mt-3 max-w-2xl text-cocoa/70">
              A simple, guardian-supported path from idea to marketplace.
            </p>
          </div>
          <ol className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              "A young creator is represented through a guardian-managed account.",
              "The creator's products are submitted for approval.",
              "ChoraNami reviews and approves creator accounts and listings.",
              "Approved products appear in the marketplace.",
              "Customers browse and purchase creations.",
            ].map((step, index) => (
              <li key={index} className="flex gap-4 rounded-xl border border-border/60 bg-card p-6">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-cocoa font-heading text-sm font-bold text-warm-ivory">
                  {index + 1}
                </span>
                <p className="text-cocoa/80">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Revenue share */}
        <section className="mt-16 text-center">
          <h2 className="font-heading text-2xl font-bold text-cocoa">Revenue sharing</h2>
          <p className="mx-auto mt-3 max-w-2xl text-cocoa/80">
            Proposed split: <span className="font-semibold text-cocoa">95% to the creator</span> and{" "}
            <span className="font-semibold text-cocoa">5% to ChoraNami</span>, subject to final
            transaction, refund, delivery and payout arrangements.
          </p>
        </section>

        {/* CTA */}
        <section className="mt-16 rounded-2xl border border-border/60 bg-card p-8 text-center md:p-12">
          <h2 className="font-heading text-2xl font-bold text-cocoa md:text-3xl">
            Become a ChoraNami Maker
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-cocoa/80">
            Are you a young creator, or do you represent one? Tell us what you make and we will be
            in touch.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button asChild className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90">
              <Link to="/contact">Apply to sell</Link>
            </Button>
            <Button asChild variant="outline">
              <a href="https://wa.me/254713268806" target="_blank" rel="noreferrer">
                WhatsApp us
              </a>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}

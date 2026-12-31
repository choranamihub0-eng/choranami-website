import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Calendar, Download, Package, Palette, PenTool, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eyebrow } from "@/components/site/eyebrow";
import { FadeIn } from "@/components/site/fade-in";

export const Route = createFileRoute("/choranami-studio")({
  component: ChoranamiStudioPage,
});

const collections = [
  {
    collection: "The Creative Library",
    products: "Drawing books, colouring books and creative learning resources",
    icon: BookOpen,
  },
  {
    collection: "The Maker's Desk",
    products: "Crochet planners, creative journals and project trackers",
    icon: PenTool,
  },
  {
    collection: "Story & Imagination",
    products: "Kiswahili storybooks and children's publications",
    icon: BookOpen,
  },
  {
    collection: "Artful Living",
    products: "Artistic calendars, prints and stationery",
    icon: Calendar,
  },
  {
    collection: "Creative Kits",
    products: "Curated craft kits and creative materials",
    icon: Package,
  },
  {
    collection: "Digital Studio",
    products: "Downloadable PDFs, planners, printables and digital resources",
    icon: Download,
  },
];

const examples = [
  "ChoraNami Drawing Book – digital PDF",
  "Crochet Planner",
  "Ndoto Zangu – a planned Kiswahili children's story and colouring book collection, beginning with Asha na Ndoto ya Uchoraji for ages 6–8",
  "Artistic pocket calendar with a to-do list and artwork that can be cut out and framed",
];

const howItWorks = [
  "ChoraNami develops or sources its own creative products.",
  "Products are organised into collections.",
  "Customers browse the online shop.",
  "Customers purchase digital or physical products.",
  "Digital products are delivered electronically; physical products follow the shop's fulfilment arrangements.",
];

function ChoranamiStudioPage() {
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
                <Palette className="mx-auto h-10 w-10 text-antique-gold lg:mx-0" />
                <h1 className="mt-4 font-heading text-5xl font-bold leading-[1.05] text-cocoa md:text-6xl lg:text-7xl">
                  ChoraNami Studio
                </h1>
                <p className="mt-4 text-2xl font-medium text-cocoa/90 md:text-3xl">
                  The Creative Shop
                </p>
                <p className="mx-auto mt-4 max-w-xl text-lg text-cocoa/70 lg:mx-0">
                  A little inspiration goes a long way.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
                  <Button asChild className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90">
                    <Link to="/contact">Enquire</Link>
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
                  src="/images/studio-hero.jpg"
                  alt="ChoraNami Studio creative products"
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
                ChoraNami Studio is ChoraNami's own retail shop. It sells products created,
                published, designed or curated by ChoraNami to inspire creativity, learning,
                imagination and everyday organisation.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Collections */}
      <section className="px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <div className="text-center">
              <Eyebrow>Product collections</Eyebrow>
              <h2 className="mt-3 font-heading text-4xl font-bold text-cocoa md:text-5xl lg:text-6xl">
                Six collections
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/70">
                Each built to spark a different kind of creativity.
              </p>
            </div>
          </FadeIn>

          {/* Mobile: cards */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:hidden">
            {collections.map((item, index) => (
              <FadeIn key={item.collection} delay={index * 60}>
                <Card className="rounded-[2rem] border-border/60 bg-card shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                  <CardHeader>
                    <item.icon className="h-8 w-8 text-antique-gold" />
                    <CardTitle className="font-heading text-xl text-cocoa">
                      {item.collection}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-cocoa/80">{item.products}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>

          {/* Desktop: table */}
          <FadeIn delay={100}>
            <div className="mt-12 hidden overflow-hidden rounded-[2.5rem] border border-border/60 bg-card shadow-lg lg:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-heading text-cocoa">Collection</TableHead>
                    <TableHead className="font-heading text-cocoa">Products</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {collections.map((item) => (
                    <TableRow key={item.collection}>
                      <TableCell className="font-medium text-cocoa">
                        <div className="flex items-center gap-3">
                          <item.icon className="h-5 w-5 text-antique-gold" />
                          {item.collection}
                        </div>
                      </TableCell>
                      <TableCell className="text-cocoa/80">{item.products}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Examples */}
      <section className="bg-warm-ivory px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <div className="text-center">
              <Eyebrow>Examples</Eyebrow>
              <h2 className="mt-3 font-heading text-4xl font-bold text-cocoa md:text-5xl lg:text-6xl">
                Coming from the Studio
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/70">
                A taste of what the shop is building towards.
              </p>
            </div>
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {examples.map((example, index) => (
              <FadeIn key={index} delay={index * 70}>
                <Card className="h-full rounded-[2rem] border-border/60 bg-card shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                  <CardHeader>
                    <ShoppingBag className="h-8 w-8 text-antique-gold" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-cocoa/80">{example}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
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
                From ChoraNami to you
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-warm-ivory/80">
                From creative work to your hands.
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
          <FadeIn delay={350}>
            <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-warm-ivory/60">
              The existing Shopify store is the intended foundation for ChoraNami Studio, subject to
              confirming its current setup.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Distinction reminder */}
      <section className="bg-soft-sand px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <div className="rounded-[2.5rem] bg-card p-8 shadow-lg md:p-14">
              <Eyebrow>The difference</Eyebrow>
              <h2 className="mt-3 font-heading text-3xl font-bold text-cocoa md:text-4xl">
                Made vs Studio
              </h2>
              <p className="mt-4 max-w-3xl text-lg text-cocoa/80">
                A young creator selling a handmade beaded bag belongs on{" "}
                <Link to="/choranami-made" className="text-antique-gold hover:underline">
                  ChoraNami Made
                </Link>
                . A ChoraNami-designed drawing book belongs in ChoraNami Studio. The two shops stay
                separate so young creators' identities remain clear and ChoraNami's own products are
                easy to recognise.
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
                Interested in ChoraNami Studio?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-cocoa/80">
                Have a question about a product, collection or order? Get in touch and we will help.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button asChild className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90">
                  <Link to="/contact">Enquire</Link>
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

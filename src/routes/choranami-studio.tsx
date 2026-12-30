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

function ChoranamiStudioPage() {
  return (
    <div className="flex flex-col px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-6xl">
        {/* Hero */}
        <div className="text-center">
          <Palette className="mx-auto h-10 w-10 text-antique-gold" />
          <h1 className="mt-4 font-heading text-4xl font-bold text-cocoa md:text-5xl lg:text-6xl">
            ChoraNami Studio
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-xl font-medium text-cocoa/90 md:text-2xl">
            The Creative Shop
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-cocoa/70">
            A little inspiration goes a long way.
          </p>
        </div>

        {/* Purpose */}
        <section className="mt-16 rounded-2xl border border-border/60 bg-card p-8 md:p-12">
          <h2 className="font-heading text-2xl font-bold text-cocoa md:text-3xl">Purpose</h2>
          <p className="mt-4 max-w-3xl text-cocoa/80">
            ChoraNami Studio is ChoraNami's own retail shop. It sells products created, published,
            designed or curated by ChoraNami to inspire creativity, learning, imagination and
            everyday organisation.
          </p>
        </section>

        {/* Collections */}
        <section className="mt-16">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-cocoa">Product collections</h2>
            <p className="mx-auto mt-3 max-w-2xl text-cocoa/70">
              Six collections, each built to spark a different kind of creativity.
            </p>
          </div>

          {/* Mobile: cards */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:hidden">
            {collections.map((item) => (
              <Card key={item.collection} className="border-border/60 bg-card">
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
            ))}
          </div>

          {/* Desktop: table */}
          <div className="mt-10 hidden overflow-hidden rounded-2xl border border-border/60 bg-card lg:block">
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
        </section>

        {/* Examples */}
        <section className="mt-16">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-cocoa">
              Examples of ChoraNami Studio products
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-cocoa/70">
              A taste of what the shop is building towards.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "ChoraNami Drawing Book – digital PDF",
              "Crochet Planner",
              "Ndoto Zangu – a planned Kiswahili children's story and colouring book collection, beginning with Asha na Ndoto ya Uchoraji for ages 6–8",
              "Artistic pocket calendar with a to-do list and artwork that can be cut out and framed",
            ].map((example, index) => (
              <Card key={index} className="border-border/60 bg-card">
                <CardHeader>
                  <ShoppingBag className="h-8 w-8 text-antique-gold" />
                </CardHeader>
                <CardContent>
                  <p className="text-cocoa/80">{example}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="mt-16 bg-warm-ivory/50 px-4 py-12 md:rounded-2xl md:px-12">
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-cocoa">How it works</h2>
            <p className="mx-auto mt-3 max-w-2xl text-cocoa/70">
              From ChoraNami's creative work to your hands.
            </p>
          </div>
          <ol className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              "ChoraNami develops or sources its own creative products.",
              "Products are organised into collections.",
              "Customers browse the online shop.",
              "Customers purchase digital or physical products.",
              "Digital products are delivered electronically; physical products follow the shop's fulfilment arrangements.",
            ].map((step, index) => (
              <li key={index} className="flex gap-4 rounded-xl border border-border/60 bg-card p-6">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-cocoa font-heading text-sm font-bold text-warm-ivory">
                  {index + 1}
                </span>
                <p className="text-cocoa/80">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-cocoa/60">
            The existing Shopify store is the intended foundation for ChoraNami Studio, subject to
            confirming its current setup.
          </p>
        </section>

        {/* Distinction reminder */}
        <section className="mt-16 rounded-2xl border border-border/60 bg-card p-8 md:p-12">
          <h2 className="font-heading text-2xl font-bold text-cocoa">
            The difference between Made and Studio
          </h2>
          <p className="mt-4 max-w-3xl text-cocoa/80">
            A young creator selling a handmade beaded bag belongs on{" "}
            <Link to="/choranami-made" className="text-antique-gold hover:underline">
              ChoraNami Made
            </Link>
            . A ChoraNami-designed drawing book belongs in ChoraNami Studio. The two shops stay
            separate so young creators' identities remain clear and ChoraNami's own products are
            easy to recognise.
          </p>
        </section>

        {/* CTA */}
        <section className="mt-16 rounded-2xl border border-border/60 bg-card p-8 text-center md:p-12">
          <h2 className="font-heading text-2xl font-bold text-cocoa md:text-3xl">
            Interested in ChoraNami Studio?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-cocoa/80">
            Have a question about a product, collection or order? Get in touch and we will help.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button asChild className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90">
              <Link to="/contact">Enquire</Link>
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

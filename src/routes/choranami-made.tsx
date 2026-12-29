import { createFileRoute, Link } from "@tanstack/react-router";
import { ShoppingBag, Store, Package } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/choranami-made")({
  component: ChoranamiMadePage,
});

function ChoranamiMadePage() {
  return (
    <div className="flex flex-col px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center">
          <Store className="mx-auto h-10 w-10 text-antique-gold" />
          <h1 className="mt-4 font-heading text-4xl font-bold text-cocoa md:text-5xl">
            ChoraNami Made
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/80">
            Products and projects built by the ChoraNami community. Shop teen-made work or apply to
            sell your own creations.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            {
              icon: Package,
              title: "Community Marketplace",
              description:
                "Browse items made by young creators — from art and crafts to digital products.",
            },
            {
              icon: ShoppingBag,
              title: "Sell with us",
              description:
                "Apply to list your own work. We handle curation and help you reach new audiences.",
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

        <div className="mt-16 rounded-2xl border border-border/60 bg-card p-8 text-center md:p-12">
          <h2 className="font-heading text-2xl font-bold text-cocoa">Become a ChoraNami Maker</h2>
          <p className="mx-auto mt-3 max-w-xl text-cocoa/80">
            Have something you have made? Tell us about your product and we will be in touch.
          </p>
          <Button asChild className="mt-6 bg-golden-yellow text-cocoa hover:bg-golden-yellow/90">
            <Link to="/contact">Apply to sell</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

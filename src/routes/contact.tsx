import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/site/contact-form";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact ChoraNami" },
      {
        name: "description",
        content: "Send ChoraNami a message or contact the team directly by email or WhatsApp.",
      },
      { property: "og:title", content: "Contact ChoraNami" },
      {
        property: "og:description",
        content: "Send ChoraNami a message or contact the team directly by email or WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="flex flex-col px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold text-cocoa md:text-5xl">Get in touch</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/80">
            Choose a form below, or reach out directly via email or WhatsApp.
          </p>
        </div>

        <div className="mt-10">
          <ContactForm />
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border/60 bg-card p-8 text-center">
            <Mail className="mx-auto h-8 w-8 text-antique-gold" />
            <h2 className="mt-4 font-heading text-xl font-semibold text-cocoa">Email us</h2>
            <p className="mt-2 text-sm text-cocoa/70">For general questions and proposals.</p>
            <Button asChild variant="outline" className="mt-4">
              <a href="mailto:choranamihub0@gmail.com">choranamihub0@gmail.com</a>
            </Button>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card p-8 text-center">
            <MessageCircle className="mx-auto h-8 w-8 text-antique-gold" />
            <h2 className="mt-4 font-heading text-xl font-semibold text-cocoa">WhatsApp us</h2>
            <p className="mt-2 text-sm text-cocoa/70">Contact the team directly on WhatsApp.</p>
            <Button asChild className="mt-4 bg-golden-yellow text-cocoa hover:bg-golden-yellow/90">
              <a href="https://wa.me/254713268806" target="_blank" rel="noreferrer">
                071 326 8806
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

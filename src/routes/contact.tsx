import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/site/contact-form";
import { Eyebrow } from "@/components/site/eyebrow";
import { FadeIn } from "@/components/site/fade-in";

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
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-warm-ivory px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-4xl">
          <FadeIn>
            <div className="text-center">
              <Eyebrow>Contact</Eyebrow>
              <h1 className="mt-3 font-heading text-5xl font-bold leading-[1.05] text-cocoa md:text-6xl lg:text-7xl">
                Get in touch
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-cocoa/70 md:text-xl">
                Choose a form below, or reach out directly via email or WhatsApp.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Form */}
      <section className="bg-soft-sand px-4 py-20 md:py-28">
        <div className="container mx-auto max-w-4xl">
          <FadeIn>
            <ContactForm />
          </FadeIn>
        </div>
      </section>

      {/* Direct contact */}
      <section className="bg-cocoa px-4 py-20 text-warm-ivory md:py-28">
        <div className="container mx-auto max-w-4xl">
          <FadeIn>
            <div className="text-center">
              <Eyebrow dark>Direct contact</Eyebrow>
              <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
                Prefer to reach out directly?
              </h2>
            </div>
          </FadeIn>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <FadeIn delay={100}>
              <a
                href="mailto:choranamihub0@gmail.com"
                className="flex flex-col items-center rounded-[2.5rem] border border-warm-ivory/10 bg-warm-ivory/5 p-10 text-center backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:bg-warm-ivory/10"
              >
                <Mail className="h-10 w-10 text-golden-yellow" />
                <h3 className="mt-4 font-heading text-2xl font-semibold">Email us</h3>
                <p className="mt-2 text-warm-ivory/80">For general questions and proposals.</p>
                <Button
                  asChild
                  variant="outline"
                  className="mt-6 rounded-full border-warm-ivory/30 bg-transparent text-warm-ivory hover:bg-warm-ivory hover:text-cocoa"
                >
                  <span>choranamihub0@gmail.com</span>
                </Button>
              </a>
            </FadeIn>
            <FadeIn delay={180}>
              <a
                href="https://wa.me/254713268806"
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center rounded-[2.5rem] border border-warm-ivory/10 bg-warm-ivory/5 p-10 text-center backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:bg-warm-ivory/10"
              >
                <MessageCircle className="h-10 w-10 text-golden-yellow" />
                <h3 className="mt-4 font-heading text-2xl font-semibold">WhatsApp us</h3>
                <p className="mt-2 text-warm-ivory/80">Contact the team directly on WhatsApp.</p>
                <Button
                  asChild
                  className="mt-6 rounded-full bg-golden-yellow text-cocoa hover:bg-golden-yellow/90"
                >
                  <span>071 326 8806</span>
                </Button>
              </a>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}

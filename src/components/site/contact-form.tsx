"use client";

import { Mail, MessageSquare, Send, Store, UserPlus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

type TabKey = "enquire" | "sell" | "join";

const FORMS: Record<
  TabKey,
  {
    label: string;
    icon: React.ElementType;
    subject: string;
    fields: { name: string; email: string; extra?: string; message: string };
    extras?: { label: string; placeholder: string };
    intro: string;
  }
> = {
  enquire: {
    label: "General enquiry",
    icon: MessageSquare,
    subject: "General enquiry from ChoraNami website",
    fields: { name: "", email: "", message: "" },
    intro: "Ask us anything about ChoraNami, our clubs or how to get involved.",
  },
  sell: {
    label: "Apply to sell",
    icon: Store,
    subject: "Application to sell on ChoraNami Made",
    fields: { name: "", email: "", extra: "", message: "" },
    extras: {
      label: "Product or craft category",
      placeholder: "e.g. Jewellery, digital art, knitwear",
    },
    intro:
      "Tell us what you make and we will review your application for the ChoraNami Made marketplace.",
  },
  join: {
    label: "Join the Learning Hub",
    icon: UserPlus,
    subject: "Learning Hub registration interest",
    fields: { name: "", email: "", extra: "", message: "" },
    extras: {
      label: "Age group or grade",
      placeholder: "e.g. Grade 10",
    },
    intro: "Register your interest for the AI for Teens Learning Hub and upcoming programmes.",
  },
};

export function ContactForm() {
  const [activeTab, setActiveTab] = useState<TabKey>("enquire");
  const [values, setValues] = useState<Record<TabKey, Record<string, string>>>({
    enquire: { ...FORMS.enquire.fields },
    sell: { ...FORMS.sell.fields },
    join: { ...FORMS.join.fields },
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (tab: TabKey, field: string, value: string) => {
    setValues((prev) => ({ ...prev, [tab]: { ...prev[tab], [field]: value } }));
  };

  const handleSubmit = (tab: TabKey) => (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = values[tab];
    const subject = encodeURIComponent(FORMS[tab].subject);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}${
        data.extra ? `\n${FORMS[tab].extras?.label}: ${data.extra}` : ""
      }\n\nMessage:\n${data.message}`,
    );
    window.location.href = `mailto:choranamihub0@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-border/60 bg-card p-8 text-center md:p-12">
        <Mail className="mx-auto h-10 w-10 text-antique-gold" />
        <h3 className="mt-4 font-heading text-2xl font-bold text-cocoa">Thank you</h3>
        <p className="mx-auto mt-2 max-w-md text-cocoa/80">
          Your email client should have opened with your message addressed to us. If it did not, you
          can also WhatsApp us on 071 326 8806.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setSubmitted(false);
            setValues({
              enquire: { ...FORMS.enquire.fields },
              sell: { ...FORMS.sell.fields },
              join: { ...FORMS.join.fields },
            });
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as TabKey)}>
      <TabsList className="grid w-full grid-cols-3 bg-warm-ivory/50 text-cocoa/70">
        {(Object.keys(FORMS) as TabKey[]).map((key) => {
          const form = FORMS[key];
          return (
            <TabsTrigger
              key={key}
              value={key}
              className="flex items-center justify-center gap-2 data-[state=active]:bg-card data-[state=active]:text-cocoa"
            >
              <form.icon className="h-4 w-4" />
              <span className="hidden sm:inline">{form.label}</span>
            </TabsTrigger>
          );
        })}
      </TabsList>
      {(Object.keys(FORMS) as TabKey[]).map((key) => {
        const form = FORMS[key];
        const data = values[key];
        return (
          <TabsContent key={key} value={key}>
            <form
              onSubmit={handleSubmit(key)}
              className="rounded-2xl border border-border/60 bg-card p-6 md:p-8"
            >
              <p className="mb-6 text-cocoa/80">{form.intro}</p>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor={`${key}-name`}>Name</Label>
                  <Input
                    id={`${key}-name`}
                    value={data.name}
                    onChange={(e) => handleChange(key, "name", e.target.value)}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`${key}-email`}>Email</Label>
                  <Input
                    id={`${key}-email`}
                    type="email"
                    value={data.email}
                    onChange={(e) => handleChange(key, "email", e.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                </div>
                {form.extras && (
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor={`${key}-extra`}>{form.extras.label}</Label>
                    <Input
                      id={`${key}-extra`}
                      value={data.extra || ""}
                      onChange={(e) => handleChange(key, "extra", e.target.value)}
                      placeholder={form.extras.placeholder}
                    />
                  </div>
                )}
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor={`${key}-message`}>Message</Label>
                  <Textarea
                    id={`${key}-message`}
                    value={data.message}
                    onChange={(e) => handleChange(key, "message", e.target.value)}
                    placeholder="Tell us more..."
                    rows={5}
                    required
                  />
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button type="submit" className="bg-cocoa text-warm-ivory hover:bg-cocoa/90">
                  <Send className="mr-2 h-4 w-4" />
                  Send message
                </Button>
                <p className="text-xs text-muted-foreground">
                  This will open your email app so you can send the message directly.
                </p>
              </div>
            </form>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}

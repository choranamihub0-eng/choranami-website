"use client";

import { Mail, MessageSquare, Send, Store, UserPlus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact";

type TabKey = "enquire" | "sell" | "join";

interface FormFields {
  name: string;
  email: string;
  message: string;
  extra?: string;
}

const SUBMISSION_TYPES: Record<TabKey, "enquiry" | "creator_application" | "learning_hub"> = {
  enquire: "enquiry",
  sell: "creator_application",
  join: "learning_hub",
};

const FORMS: Record<
  TabKey,
  {
    label: string;
    icon: React.ElementType;
    subject: string;
    fields: FormFields;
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
    fields: { name: "", email: "", message: "", extra: "" },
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
    fields: { name: "", email: "", message: "", extra: "" },
    extras: {
      label: "Age group or grade",
      placeholder: "e.g. Grade 10",
    },
    intro: "Register your interest for the AI for Teens Learning Hub and upcoming programmes.",
  },
};

const DEFAULT_VALUES: Record<TabKey, FormFields> = {
  enquire: { ...FORMS.enquire.fields },
  sell: { ...FORMS.sell.fields },
  join: { ...FORMS.join.fields },
};

export function ContactForm() {
  const [activeTab, setActiveTab] = useState<TabKey>("enquire");
  const [values, setValues] = useState<Record<TabKey, FormFields>>(DEFAULT_VALUES);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (tab: TabKey, field: keyof FormFields, value: string) => {
    setValues((prev) => ({ ...prev, [tab]: { ...prev[tab], [field]: value } }));
  };

  const openMailto = (tab: TabKey) => {
    const data = values[tab];
    const subject = encodeURIComponent(FORMS[tab].subject);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}${
        data.extra ? `\n${FORMS[tab].extras?.label}: ${data.extra}` : ""
      }\n\nMessage:\n${data.message}`,
    );
    window.location.href = `mailto:choranamihub0@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (tab: TabKey) => async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const data = values[tab];
    const details: Record<string, string> = {};
    if (data.extra) {
      details[FORMS[tab].extras?.label ?? "extra"] = data.extra;
    }

    try {
      await submitContact({
        data: {
          submission_type: SUBMISSION_TYPES[tab],
          name: data.name,
          email: data.email,
          message: data.message,
          details,
        },
      });
      setStatus("success");
      setValues({
        enquire: { ...FORMS.enquire.fields },
        sell: { ...FORMS.sell.fields },
        join: { ...FORMS.join.fields },
      });
    } catch (error) {
      console.error(error);
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      );
      // Give the visitor a reliable fallback if the database save fails.
      openMailto(tab);
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-border/60 bg-card p-8 text-center md:p-12">
        <Mail className="mx-auto h-10 w-10 text-antique-gold" />
        <h3 className="mt-4 font-heading text-2xl font-bold text-cocoa">Message sent</h3>
        <p className="mx-auto mt-2 max-w-md text-cocoa/80">
          Thank you. We have received your message and will get back to you soon.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setStatus("idle");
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
              {status === "error" && (
                <div className="mb-6 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
                  {errorMessage || "We couldn't send your message."} If your email app opened, you
                  can still send your enquiry directly.
                </div>
              )}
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
                <Button
                  type="submit"
                  disabled={status === "submitting"}
                  className="bg-cocoa text-warm-ivory hover:bg-cocoa/90"
                >
                  {status === "submitting" ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send message
                    </>
                  )}
                </Button>
                <p className="text-xs text-muted-foreground">
                  Your message is saved securely and emailed to the team as a backup.
                </p>
              </div>
            </form>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}

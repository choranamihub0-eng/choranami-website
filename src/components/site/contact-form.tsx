import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Mail, MessageCircle, MessageSquare, Send, Store, UserPlus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";
import { contactSubmissionSchema } from "@/lib/submission-schema";

type TabKey = "enquire" | "sell" | "join";
type FormFields = {
  name: string;
  email: string;
  phone: string;
  category: string;
  ageGroup: string;
  message: string;
  website: string;
};
type Feedback = { tone: "success" | "error"; message: string } | null;

const SUBMISSION_TYPES: Record<TabKey, "enquiry" | "creator_application" | "learning_hub"> = {
  enquire: "enquiry",
  sell: "creator_application",
  join: "learning_hub",
};

const emptyValues: FormFields = {
  name: "",
  email: "",
  phone: "",
  category: "",
  ageGroup: "",
  message: "",
  website: "",
};

const FORMS: Record<
  TabKey,
  {
    label: string;
    icon: typeof MessageSquare;
    intro: string;
    nameLabel: string;
    extra?: { field: "category" | "ageGroup"; label: string; placeholder: string };
  }
> = {
  enquire: {
    label: "General enquiry",
    icon: MessageSquare,
    intro: "Ask us anything about ChoraNami, our clubs or how to get involved.",
    nameLabel: "Name",
  },
  sell: {
    label: "Apply to sell",
    icon: Store,
    intro:
      "Tell us what you make. A parent or guardian should oversee applications from young creators.",
    nameLabel: "Creator or guardian name",
    extra: {
      field: "category",
      label: "Product or craft category",
      placeholder: "e.g. textile art, beading, original artwork",
    },
  },
  join: {
    label: "Join the Learning Hub",
    icon: UserPlus,
    intro: "Register your interest in AI for Teens and upcoming Learning Hub programmes.",
    nameLabel: "Learner or guardian name",
    extra: {
      field: "ageGroup",
      label: "Age group or grade (optional)",
      placeholder: "e.g. Grade 10",
    },
  },
};

const emailHref = "mailto:choranamihub0@gmail.com";
const whatsappHref = "https://wa.me/254713268806";

export function ContactForm({
  initialTab = "enquire",
  showTabs = true,
}: {
  initialTab?: TabKey;
  showTabs?: boolean;
}) {
  const [activeTab, setActiveTab] = useState<TabKey>(initialTab);
  const [values, setValues] = useState<Record<TabKey, FormFields>>({
    enquire: { ...emptyValues },
    sell: { ...emptyValues },
    join: { ...emptyValues },
  });
  const [feedback, setFeedback] = useState<Feedback>(null);
  const submitContactFn = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: submitContactFn });
  const keys: TabKey[] = showTabs ? ["enquire", "sell", "join"] : [activeTab];

  const handleChange = (tab: TabKey, field: keyof FormFields, value: string) => {
    setValues((previous) => ({
      ...previous,
      [tab]: { ...previous[tab], [field]: value },
    }));
    if (feedback?.tone === "error") setFeedback(null);
  };

  const handleSubmit = (tab: TabKey) => async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);

    const formValues = values[tab];
    const details: Record<string, string> = {};
    if (tab === "sell" && formValues.category.trim())
      details["Product or craft category"] = formValues.category.trim();
    if (tab === "join" && formValues.ageGroup.trim())
      details["Age group or grade"] = formValues.ageGroup.trim();

    const parsed = contactSubmissionSchema.safeParse({
      submission_type: SUBMISSION_TYPES[tab],
      name: formValues.name,
      email: formValues.email,
      ...(formValues.phone.trim() ? { phone: formValues.phone.trim() } : {}),
      message: formValues.message,
      details,
      website: formValues.website,
    });

    if (!parsed.success) {
      setFeedback({
        tone: "error",
        message: parsed.error.issues[0]?.message ?? "Please check your details and try again.",
      });
      return;
    }

    try {
      await mutation.mutateAsync({ data: parsed.data });
      setFeedback({
        tone: "success",
        message: "Your message has been saved for the ChoraNami team to review.",
      });
      setValues((previous) => ({ ...previous, [tab]: { ...emptyValues } }));
    } catch {
      setFeedback({
        tone: "error",
        message:
          "We couldn't save your message just now. Please try again or contact us directly below.",
      });
    }
  };

  return (
    <Tabs
      value={activeTab}
      onValueChange={(value) => {
        if (value === "enquire" || value === "sell" || value === "join") {
          setActiveTab(value);
          setFeedback(null);
        }
      }}
    >
      {showTabs && (
        <TabsList
          aria-label="Choose a contact form"
          className="grid w-full grid-cols-3 bg-warm-ivory/50 text-cocoa/70"
        >
          {keys.map((key) => {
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
      )}

      {keys.map((key) => {
        const form = FORMS[key];
        const formValues = values[key];

        return (
          <TabsContent key={key} value={key}>
            <form
              noValidate
              onSubmit={handleSubmit(key)}
              className="rounded-2xl border border-border/60 bg-card p-6 md:p-8"
            >
              <p className="mb-6 text-cocoa/80">{form.intro}</p>
              {feedback && (
                <div
                  aria-live="polite"
                  className={
                    feedback.tone === "error"
                      ? "mb-6 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive"
                      : "mb-6 rounded-xl border border-antique-gold/30 bg-antique-gold/10 p-4 text-sm text-cocoa"
                  }
                >
                  {feedback.message}
                </div>
              )}

              <div className="honeypot" aria-hidden="true">
                <Label htmlFor={`${key}-website`}>Leave this field empty</Label>
                <Input
                  id={`${key}-website`}
                  name="website"
                  value={formValues.website}
                  onChange={(event) => handleChange(key, "website", event.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor={`${key}-name`}>{form.nameLabel}</Label>
                  <Input
                    id={`${key}-name`}
                    name="name"
                    value={formValues.name}
                    onChange={(event) => handleChange(key, "name", event.target.value)}
                    placeholder="Your name"
                    maxLength={200}
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`${key}-email`}>Email</Label>
                  <Input
                    id={`${key}-email`}
                    name="email"
                    type="email"
                    value={formValues.email}
                    onChange={(event) => handleChange(key, "email", event.target.value)}
                    placeholder="you@example.com"
                    maxLength={200}
                    autoComplete="email"
                    required
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor={`${key}-phone`}>
                    Phone <span className="text-muted-foreground">(optional)</span>
                  </Label>
                  <Input
                    id={`${key}-phone`}
                    name="phone"
                    type="tel"
                    value={formValues.phone}
                    onChange={(event) => handleChange(key, "phone", event.target.value)}
                    placeholder="Your phone number"
                    maxLength={40}
                    autoComplete="tel"
                  />
                </div>
                {form.extra && (
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor={`${key}-extra`}>{form.extra.label}</Label>
                    <Input
                      id={`${key}-extra`}
                      value={formValues[form.extra.field]}
                      onChange={(event) =>
                        handleChange(key, form.extra?.field ?? "category", event.target.value)
                      }
                      placeholder={form.extra.placeholder}
                      maxLength={200}
                    />
                  </div>
                )}
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor={`${key}-message`}>Message</Label>
                  <Textarea
                    id={`${key}-message`}
                    name="message"
                    value={formValues.message}
                    onChange={(event) => handleChange(key, "message", event.target.value)}
                    placeholder="Tell us a little more..."
                    rows={5}
                    maxLength={5000}
                    required
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button
                  type="submit"
                  disabled={mutation.isPending}
                  className="bg-cocoa text-warm-ivory hover:bg-cocoa/90"
                >
                  {mutation.isPending ? (
                    "Sending…"
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" /> Send message
                    </>
                  )}
                </Button>
                <p className="text-xs text-muted-foreground">
                  Submitting saves your details securely for the ChoraNami team.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border/60 pt-5">
                <span className="mr-1 text-sm text-muted-foreground">
                  Prefer to contact us directly?
                </span>
                <Button asChild size="sm" variant="outline">
                  <a href={emailHref}>
                    <Mail className="mr-2 h-4 w-4" /> Email
                  </a>
                </Button>
                <Button
                  asChild
                  size="sm"
                  className="bg-golden-yellow text-cocoa hover:bg-golden-yellow/90"
                >
                  <a href={whatsappHref} target="_blank" rel="noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp
                  </a>
                </Button>
              </div>
            </form>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}

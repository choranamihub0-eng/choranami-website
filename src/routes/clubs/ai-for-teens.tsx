import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, Lightbulb } from "lucide-react";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/clubs/ai-for-teens")({
  component: AiForTeensClubPage,
});

function AiForTeensClubPage() {
  return (
    <div className="flex flex-col px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-3xl text-center">
        <div className="mb-6 text-left text-sm text-muted-foreground">
          <Link to="/clubs" className="hover:text-cocoa">
            ← ChoraNami Clubs
          </Link>
        </div>
        <Lightbulb className="mx-auto h-10 w-10 text-antique-gold" />
        <h1 className="mt-4 font-heading text-4xl font-bold text-cocoa md:text-5xl">
          AI for Teens Club
        </h1>
        <p className="mt-3 font-heading text-2xl font-semibold text-cocoa">
          Understand. Create. Innovate.
        </p>
        <p className="mx-auto mt-4 text-lg text-cocoa/80">
          The AI for Teens Club covers the same three learning tracks as the ChoraNami Learning Hub:
          Understand Technology, Create with Technology and Innovate with AI. It is designed for
          learners aged 13–18 who want to explore technology and AI through guided, hands-on
          sessions.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild variant="outline" className="border-cocoa/30 text-cocoa hover:bg-cocoa/5">
            <Link to="/learning-hub">
              Read more on the Learning Hub <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild className="bg-cocoa text-warm-ivory hover:bg-cocoa/90">
            <Link to="/contact">Enquire About This Club</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

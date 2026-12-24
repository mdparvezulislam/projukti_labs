import { Suspense } from "react";
import { Badge } from "@/components/ui/badge";
import { QuoteForm } from "@/components/forms/quote-form";
import { ShieldCheck, Clock, Wallet } from "lucide-react";

export const metadata = {
  title: "Get a Free Quote",
  description:
    "Tell us what you need and get a clear price estimate and timeline within 24 hours.",
};

interface PageProps {
  searchParams: Promise<{ service?: string; package?: string }>;
}

async function QuoteFormContainer({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; package?: string }>;
}) {
  const params = await searchParams;
  const initialService = params?.service || "";
  const initialPackage = params?.package || "";
  return <QuoteForm initialService={initialService} initialPackage={initialPackage} />;
}

export default function GetAQuotePage({ searchParams }: PageProps) {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-8 sm:space-y-10">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <Badge variant="accent">Free Quote</Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary">
          Tell Us About Your Project
        </h1>
        <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
          Fill in a few quick details. We&apos;ll send back a clear plan, timeline, and price within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-warm-sm">
          <Clock className="h-5 w-5 text-brand-orange-strong dark:text-accent shrink-0" />
          <div className="text-xs">
            <span className="font-bold text-text-primary block">24-Hour Reply</span>
            <span className="text-text-secondary">Fast, personal response</span>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-warm-sm">
          <Wallet className="h-5 w-5 text-brand-orange-strong dark:text-accent shrink-0" />
          <div className="text-xs">
            <span className="font-bold text-text-primary block">Clear Pricing</span>
            <span className="text-text-secondary">No hidden charges</span>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-warm-sm">
          <ShieldCheck className="h-5 w-5 text-brand-orange-strong dark:text-accent shrink-0" />
          <div className="text-xs">
            <span className="font-bold text-text-primary block">100% Yours</span>
            <span className="text-text-secondary">Full ownership on handover</span>
          </div>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="h-96 rounded-2xl border border-border bg-surface/30 animate-pulse" />
        }
      >
        <QuoteFormContainer searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

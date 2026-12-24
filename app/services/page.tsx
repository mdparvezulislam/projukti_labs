import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedFeatureIcon } from "@/components/ui/animated-feature-icon";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  ShoppingBag,
  ShieldCheck,
  Store,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

export const metadata = {
  title: "Services",
  description:
    "Simple, clear services for business owners: product websites, complete online stores, and ongoing website care.",
};

const SERVICE_CARDS = [
  {
    slug: "landing-page-meta-pixel",
    icon: Globe,
    tone: "orange" as const,
    motion: "float" as const,
    title: "Business & Product Websites",
    summary:
      "Fast, mobile-friendly pages made to turn visitors into real messages, calls, and orders.",
    startingPrice: "৳ 12,000",
    points: [
      "Looks sharp on every phone & computer",
      "Easy order or contact button",
      "Accurate ad visitor tracking built in",
    ],
    cta: "See Packages",
  },
  {
    slug: "complete-ecommerce-website",
    icon: ShoppingBag,
    tone: "green" as const,
    motion: "bounce" as const,
    title: "Complete Online Stores",
    summary:
      "A full shop where customers can browse products, pay easily, and track their orders without hassle.",
    startingPrice: "৳ 35,000",
    points: [
      "bKash, Nagad, card & Cash on Delivery",
      "Simple dashboard to manage orders",
      "No commission taken on your sales",
    ],
    cta: "See Packages",
  },
  {
    slug: "website-maintenance",
    icon: ShieldCheck,
    tone: "blue" as const,
    motion: "glow" as const,
    title: "Website Care & Support",
    summary:
      "Monthly peace of mind. We watch your site, keep safe backups, and fix issues fast.",
    startingPrice: "৳ 3,000 / mo",
    points: [
      "Regular safety updates & checks",
      "Automatic backups of your site",
      "Friendly help whenever you ask",
    ],
    cta: "See Care Plans",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-10 sm:space-y-14">
      {/* Header */}
      <div className="max-w-2xl space-y-3">
        <Badge variant="accent">Services</Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
          What We Build for Your Business
        </h1>
        <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
          Clear prices, simple language, and helpful support from start to finish.
        </p>
      </div>

      {/* Featured Product: Projukti Landing */}
      <div className="rounded-3xl border border-brand-orange/35 bg-card p-6 sm:p-8 shadow-warm-md flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent" className="gap-1.5">
              <Store className="h-3.5 w-3.5" />
              Featured Product
            </Badge>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/15 px-2.5 py-0.5 rounded-full border border-emerald-200/80 dark:border-emerald-500/30">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Now
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
            Projukti Landing — Ready Online Store Builder
          </h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            Built for Facebook sellers and cash-on-delivery shops. Open your page fast, spot risky orders early, and book couriers with one click.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Button size="lg" variant="primary" asChild className="rounded-xl min-h-[44px]">
            <a href="https://lp.projuktilabs.tech" target="_blank" rel="noopener noreferrer">
              Open Live Site
              <ArrowUpRight className="ml-1.5 h-4 w-4" />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-xl bg-card min-h-[44px]">
            <Link href="/services/projukti-landing">
              Details &amp; Plans
              <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* 3 Core Services */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SERVICE_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.slug}
              className="group rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-warm-sm hover:shadow-warm-md hover:border-brand-orange/35 transition-all flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <AnimatedFeatureIcon motion={card.motion} tone={card.tone} size="lg">
                    <Icon className="h-6 w-6" />
                  </AnimatedFeatureIcon>
                  <span className="text-xs font-bold text-brand-orange-strong dark:text-accent bg-brand-orange-soft/60 dark:bg-accent/10 px-2.5 py-1 rounded-full">
                    From {card.startingPrice}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-xl font-bold text-text-primary">{card.title}</h2>
                  <p className="text-sm text-text-secondary leading-relaxed">{card.summary}</p>
                </div>

                <ul className="space-y-2 text-sm text-text-secondary pt-1">
                  {card.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button variant="primary" asChild className="w-full rounded-xl min-h-[44px]">
                <Link href={`/services/${card.slug}`}>
                  {card.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          );
        })}
      </div>

      {/* Simple CTA */}
      <div className="rounded-3xl border border-border bg-card p-7 sm:p-10 text-center space-y-4 shadow-warm-sm">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
          Not Sure Which One Fits You?
        </h2>
        <p className="text-sm sm:text-base text-text-secondary max-w-lg mx-auto">
          Tell us about your business and we&apos;ll suggest the simplest option that matches your budget.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <Button size="lg" variant="primary" asChild className="rounded-xl min-h-[44px]">
            <Link href="/get-a-quote">
              Ask for a Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-xl bg-card min-h-[44px]">
            <Link href="/contact">Message Us</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

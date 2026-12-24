import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedFeatureIcon } from "@/components/ui/animated-feature-icon";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  HardDrive,
  Headphones,
} from "lucide-react";

export const metadata = {
  title: "Website Care & Support",
  description:
    "Keep your website safe, fast, and up to date with regular backups, quick fixes, and friendly support.",
};

const PILLARS = [
  {
    icon: ShieldCheck,
    tone: "green" as const,
    motion: "glow" as const,
    title: "Safety Checks",
    desc: "We keep your website protected and fix security issues before they cause trouble.",
  },
  {
    icon: HardDrive,
    tone: "blue" as const,
    motion: "float" as const,
    title: "Regular Backups",
    desc: "Safe copies of your site are stored regularly so you never lose your work.",
  },
  {
    icon: Clock,
    tone: "orange" as const,
    motion: "pulse" as const,
    title: "Uptime Watching",
    desc: "We keep an eye on your site so we know right away if anything goes down.",
  },
  {
    icon: Headphones,
    tone: "amber" as const,
    motion: "wiggle" as const,
    title: "Friendly Help",
    desc: "Need a banner changed or a quick update? Just send us a message.",
  },
];

const PLANS = [
  {
    name: "Basic Care",
    price: "৳ 3,000",
    period: "/ month",
    desc: "Good for small business websites.",
    items: [
      "Weekly backups & safety checks",
      "Uptime monitoring",
      "Quick email support",
    ],
    featured: false,
  },
  {
    name: "Business Care",
    price: "৳ 7,500",
    period: "/ month",
    desc: "Best for active online stores.",
    items: [
      "Daily backups & fast recovery",
      "Monthly text & image updates",
      "Priority WhatsApp & email help",
    ],
    featured: true,
  },
  {
    name: "Dedicated Support",
    price: "৳ 15,000",
    period: "/ month",
    desc: "Hands-on monthly help for busy brands.",
    items: [
      "Fast same-day replies",
      "Ongoing improvements & checks",
      "Monthly summary report",
    ],
    featured: false,
  },
];

export default function WebsiteMaintenancePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-12 sm:space-y-16">
      <div className="max-w-3xl space-y-4">
        <Badge variant="accent">Care &amp; Support</Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
          Website Care &amp; Support
        </h1>
        <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
          Focus on running your business while we keep your website fast, safe, and online every day.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Button size="lg" variant="primary" asChild className="rounded-xl min-h-[44px]">
            <Link href="/get-a-quote?service=website-maintenance">
              Choose a Care Plan
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-xl bg-card min-h-[44px]">
            <Link href="/contact">Ask a Question</Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PILLARS.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.title}
              className="group rounded-2xl border border-border bg-card p-5 space-y-3 shadow-warm-sm"
            >
              <AnimatedFeatureIcon motion={p.motion} tone={p.tone} size="md">
                <Icon className="h-5 w-5" />
              </AnimatedFeatureIcon>
              <h2 className="text-base font-bold text-text-primary">{p.title}</h2>
              <p className="text-sm text-text-secondary leading-relaxed">{p.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
          Monthly Care Plans
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border bg-card p-6 space-y-5 flex flex-col justify-between shadow-warm-sm ${
                plan.featured ? "border-brand-orange/60 ring-1 ring-brand-orange/25" : "border-border"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-text-primary">{plan.name}</h3>
                  {plan.featured && <Badge variant="accent">Popular</Badge>}
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-text-primary">{plan.price}</span>
                  <span className="text-sm text-text-muted">{plan.period}</span>
                </div>
                <p className="text-sm text-text-secondary">{plan.desc}</p>
                <ul className="space-y-2 text-sm text-text-secondary pt-2">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Button
                variant={plan.featured ? "primary" : "outline"}
                asChild
                className="w-full rounded-xl min-h-[44px]"
              >
                <Link href="/get-a-quote?service=website-maintenance">
                  Pick {plan.name}
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

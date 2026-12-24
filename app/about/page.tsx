import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedFeatureIcon } from "@/components/ui/animated-feature-icon";
import {
  ArrowRight,
  HeartHandshake,
  Zap,
  ShieldCheck,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

export const metadata = {
  title: "About Us",
  description:
    "We build clean, fast websites and online stores that are easy to understand, simple to manage, and built around real business needs.",
};

const VALUES = [
  {
    icon: Zap,
    tone: "orange" as const,
    motion: "pulse" as const,
    title: "Fast & Simple",
    desc: "Pages that load quickly on phones and feel effortless for customers to use.",
  },
  {
    icon: MessageCircle,
    tone: "blue" as const,
    motion: "wiggle" as const,
    title: "Clear Talk",
    desc: "No confusing tech words. We explain everything in simple, honest language.",
  },
  {
    icon: ShieldCheck,
    tone: "green" as const,
    motion: "glow" as const,
    title: "Yours to Keep",
    desc: "When the work is finished, the website and everything inside it belongs 100% to you.",
  },
  {
    icon: HeartHandshake,
    tone: "amber" as const,
    motion: "float" as const,
    title: "Real Support",
    desc: "We don't disappear after launch. We're here whenever you need a hand.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-12 sm:space-y-16">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <Badge variant="accent">About Us</Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
          We Build Simple Things That Actually Work
        </h1>
        <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
          Projukti Labs is a small, hands-on digital studio started by Md Parvezul Islam. We help businesses in Bangladesh and beyond launch fast websites, online shops, and practical tools without the usual stress.
        </p>
      </div>

      {/* Values */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {VALUES.map((v) => {
          const Icon = v.icon;
          return (
            <div
              key={v.title}
              className="group rounded-2xl border border-border bg-card p-6 space-y-3 shadow-warm-sm hover:border-brand-orange/35 transition-all"
            >
              <AnimatedFeatureIcon motion={v.motion} tone={v.tone} size="md">
                <Icon className="h-5 w-5" />
              </AnimatedFeatureIcon>
              <h2 className="text-lg font-bold text-text-primary">{v.title}</h2>
              <p className="text-sm text-text-secondary leading-relaxed">{v.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Why We Started */}
      <div className="rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-warm-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <Badge variant="outline">Our Promise</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
            Honest Work, Every Single Time
          </h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            Many business owners end up with slow websites they can&apos;t easily update. We keep things clean, fast, and straightforward—so you can focus on your customers and sales.
          </p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              Upfront cost and clear delivery timeline
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              Direct communication with the founder
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              Helpful guidance even if it&apos;s your first website
            </li>
          </ul>
        </div>

        <div className="lg:col-span-5 flex flex-col items-center gap-4">
          <div className="w-full rounded-2xl border border-border overflow-hidden bg-[#FAF5ED] shadow-warm-sm">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/illustrations/studio-about.jpg"
                alt="Hand-crafted studio desk with laptop, sketches, and chai cup"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
          <div className="w-full rounded-2xl border border-border bg-surface-muted/50 px-5 py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-full bg-brand-orange text-white font-black text-sm flex items-center justify-center shadow-warm-sm shrink-0">
                PI
              </div>
              <div>
                <h3 className="text-sm font-bold text-text-primary">Md Parvezul Islam</h3>
                <p className="text-xs font-semibold text-brand-orange-strong dark:text-accent">
                  Founder, Projukti Labs
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" asChild className="rounded-xl bg-card shrink-0">
              <Link href="/founder">
                Profile
                <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-3xl border border-brand-orange/30 bg-card p-7 sm:p-10 text-center space-y-4 shadow-warm-md">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
          Have a Project in Mind?
        </h2>
        <p className="text-sm sm:text-base text-text-secondary max-w-lg mx-auto">
          Send us a quick note and let&apos;s talk about how we can help.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button size="lg" variant="primary" asChild className="rounded-xl min-h-[44px]">
            <Link href="/get-a-quote">
              Start a Project
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-xl bg-card min-h-[44px]">
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

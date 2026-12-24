import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedFeatureIcon } from "@/components/ui/animated-feature-icon";
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Zap,
  HeartHandshake,
} from "lucide-react";

export const metadata = {
  title: "Founder — Md Parvezul Islam",
  description:
    "Meet Md Parvezul Islam, founder of Projukti Labs. Focused on building fast, simple, and useful websites and online stores.",
};

const PRINCIPLES = [
  {
    icon: Zap,
    tone: "orange" as const,
    motion: "pulse" as const,
    title: "Speed First",
    desc: "If a website takes too long to open, people leave. I keep every page light and quick.",
  },
  {
    icon: MessageCircle,
    tone: "blue" as const,
    motion: "wiggle" as const,
    title: "Plain Language",
    desc: "You should always understand what you're paying for without needing a technical background.",
  },
  {
    icon: ShieldCheck,
    tone: "green" as const,
    motion: "glow" as const,
    title: "Honest Advice",
    desc: "I recommend only what your business truly needs—never unnecessary extras.",
  },
  {
    icon: HeartHandshake,
    tone: "amber" as const,
    motion: "float" as const,
    title: "Direct Care",
    desc: "When you reach out, you talk straight with me from the first message to launch day.",
  },
];

export default function FounderPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-12 sm:space-y-16">
      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <Badge variant="accent">Founder</Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
            Md Parvezul Islam
          </h1>
          <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl">
            I started Projukti Labs to help businesses get websites and online stores that are fast, easy to manage, and genuinely useful for everyday work.
          </p>
          <blockquote className="border-l-2 border-brand-orange pl-4 text-sm sm:text-base italic text-text-secondary max-w-xl">
            &ldquo;Good websites shouldn&apos;t feel complicated. They should load fast, look trustworthy, and make life easier for both you and your customers.&rdquo;
          </blockquote>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button variant="primary" asChild className="rounded-xl min-h-[44px]">
              <Link href="/get-a-quote">
                Start a Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild className="rounded-xl bg-card min-h-[44px]">
              <Link href="/contact">Send a Message</Link>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-4 flex justify-center">
          <div className="w-full max-w-xs rounded-3xl border border-border bg-card p-6 text-center space-y-3 shadow-warm-md">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-brand-orange text-white text-3xl font-black shadow-warm-sm">
              PI
            </div>
            <div>
              <h2 className="text-xl font-bold text-text-primary">Md Parvezul Islam</h2>
              <p className="text-xs font-semibold text-brand-orange-strong dark:text-accent mt-0.5">
                Founder, Projukti Labs
              </p>
              <p className="text-xs text-text-muted mt-1">
                Bangladesh · Working Worldwide
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How I Work */}
      <div className="space-y-6 border-t border-border pt-10">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
          How I Work
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRINCIPLES.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="group rounded-2xl border border-border bg-card p-5 space-y-3 shadow-warm-sm"
              >
                <AnimatedFeatureIcon motion={p.motion} tone={p.tone} size="md">
                  <Icon className="h-5 w-5" />
                </AnimatedFeatureIcon>
                <h3 className="text-base font-bold text-text-primary">{p.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-3xl border border-border bg-card p-7 sm:p-10 text-center space-y-4 shadow-warm-sm">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
          Want to Discuss an Idea?
        </h2>
        <p className="text-sm sm:text-base text-text-secondary max-w-lg mx-auto">
          Feel free to reach out anytime. I usually reply within 24 hours.
        </p>
        <Button size="lg" variant="primary" asChild className="rounded-xl min-h-[44px]">
          <Link href="/contact">
            Message Me
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}

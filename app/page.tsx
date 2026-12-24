import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedGradientBadge } from "@/components/ui/animated-gradient-badge";
import { AnimatedFeatureIcon } from "@/components/ui/animated-feature-icon";
import { SponsoredProductShowcase } from "@/components/marketing/sponsored-product-showcase";
import { FEATURED_PROJECTS } from "@/lib/projects";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Globe,
  ShoppingBag,
  ShieldCheck,
  Zap,
  MessageCircle,
  Clock,
  HeartHandshake,
  Plus,
  Rocket,
  PhoneCall,
  Wallet,
  Truck,
  Headphones,
} from "lucide-react";

export const metadata = {
  title: { absolute: "Projukti Labs | Fast Websites & Online Stores Built Simply" },
  description:
    "We build clean, fast websites, online shops, and practical business tools that are easy to use and help your business grow.",
};

const QUICK_FEATURES = [
  {
    icon: Zap,
    title: "Fast on Any Phone",
    note: "Opens quickly even on slow data",
    motion: "pulse" as const,
    tone: "orange" as const,
  },
  {
    icon: ShoppingBag,
    title: "Easy Online Orders",
    note: "Smooth checkout customers love",
    motion: "bounce" as const,
    tone: "green" as const,
  },
  {
    icon: Truck,
    title: "Simple Courier Flow",
    note: "Send parcels in fewer clicks",
    motion: "float" as const,
    tone: "blue" as const,
  },
  {
    icon: Headphones,
    title: "Friendly Support",
    note: "Real help when you need it",
    motion: "wiggle" as const,
    tone: "amber" as const,
  },
];

const CORE_SERVICES = [
  {
    href: "/services/landing-page-meta-pixel",
    icon: Globe,
    tone: "orange" as const,
    motion: "float" as const,
    title: "Business & Product Websites",
    summary: "Clean, mobile-friendly pages that turn visitors into real orders and calls.",
    cta: "See details",
  },
  {
    href: "/services/complete-ecommerce-website",
    icon: ShoppingBag,
    tone: "green" as const,
    motion: "bounce" as const,
    title: "Complete Online Stores",
    summary: "Full shops with bKash, Nagad, card payments, and easy order management.",
    cta: "See details",
  },
  {
    href: "/services/website-maintenance",
    icon: ShieldCheck,
    tone: "blue" as const,
    motion: "glow" as const,
    title: "Website Care & Support",
    summary: "Regular updates, daily backups, and quick fixes so your site stays online.",
    cta: "See plans",
  },
];

const WHY_CHOOSE_US = [
  {
    icon: MessageCircle,
    tone: "orange" as const,
    motion: "wiggle" as const,
    title: "Direct Talk",
    desc: "Speak straight with the person building your project.",
  },
  {
    icon: Wallet,
    tone: "green" as const,
    motion: "float" as const,
    title: "Clear Pricing",
    desc: "Upfront cost before we start. No surprise bills.",
  },
  {
    icon: Clock,
    tone: "blue" as const,
    motion: "pulse" as const,
    title: "On-Time Delivery",
    desc: "Steady updates and launch on the promised date.",
  },
  {
    icon: HeartHandshake,
    tone: "amber" as const,
    motion: "bounce" as const,
    title: "Ongoing Help",
    desc: "We stay around after launch to keep things smooth.",
  },
];

const SIMPLE_STEPS = [
  {
    step: "01",
    icon: PhoneCall,
    title: "Share Your Idea",
    desc: "Tell us what you sell or need. We listen and suggest the simplest plan.",
  },
  {
    step: "02",
    icon: Rocket,
    title: "We Build & Show You",
    desc: "You review a live preview on your phone and request any quick tweaks.",
  },
  {
    step: "03",
    icon: CheckCircle2,
    title: "Launch & Grow",
    desc: "Your site goes live fast, with friendly support ready whenever you need.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col gap-12 sm:gap-16 lg:gap-20 pb-16 sm:pb-20">
      {/* 1. Minimal, High-Impact Hero */}
      <section className="relative pt-8 sm:pt-12 lg:pt-16 pb-2">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Crisp Human Copy */}
            <div className="lg:col-span-7 space-y-5 text-left">
              <div className="inline-flex">
                <AnimatedGradientBadge
                  chevron
                  icon={<Rocket className="h-3.5 w-3.5 text-brand-orange" />}
                >
                  Websites &amp; Online Stores Made Simple
                </AnimatedGradientBadge>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-text-primary leading-[1.08]">
                Simple, Fast Websites <br />
                <span className="text-brand-orange-strong dark:text-accent">
                  Built for Real People
                </span>
              </h1>

              <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
                We help businesses launch clean websites, online shops, and easy-to-use tools—without confusing terms or slow pages.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  size="lg"
                  variant="primary"
                  asChild
                  className="rounded-xl px-6 h-11 shadow-warm-sm hover:shadow-warm-md text-sm font-bold min-h-[44px]"
                >
                  <Link href="/get-a-quote">
                    Start a Project
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="rounded-xl px-6 h-11 bg-card/90 border-border hover:bg-surface-muted text-sm font-semibold min-h-[44px]"
                >
                  <Link href="/portfolio">
                    See Our Work
                    <ChevronRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-text-secondary border-t border-border/60">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  Mobile-ready design
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  Clear upfront pricing
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  Full ownership stays yours
                </span>
              </div>
            </div>

            {/* Right: Visual Feature Card with Animated Icons */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-border bg-card/95 p-5 sm:p-6 shadow-warm-lg backdrop-blur-md space-y-4">
                <div className="flex items-center justify-between border-b border-border/70 pb-3.5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                      Built for everyday growth
                    </p>
                    <h2 className="text-lg font-bold text-text-primary mt-0.5">
                      Everything your site needs
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-500/30">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Ready
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {QUICK_FEATURES.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="group rounded-2xl border border-border/80 bg-surface-muted/45 p-3.5 flex items-start gap-3 hover:border-brand-orange/40 hover:bg-card transition-all"
                      >
                        <AnimatedFeatureIcon motion={item.motion} tone={item.tone} size="sm">
                          <Icon className="h-4 w-4" />
                        </AnimatedFeatureIcon>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-text-primary leading-snug">
                            {item.title}
                          </p>
                          <p className="text-xs text-text-secondary mt-0.5 leading-snug">
                            {item.note}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-xl bg-brand-orange-soft/50 dark:bg-accent/10 border border-brand-orange/20 dark:border-accent/20 px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-full bg-brand-orange text-white font-black flex items-center justify-center text-xs shrink-0">
                      PI
                    </div>
                    <div className="text-xs">
                      <p className="font-bold text-text-primary">Md Parvezul Islam</p>
                      <p className="text-text-secondary">Replies within 24 hours</p>
                    </div>
                  </div>
                  <Link
                    href="/founder"
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-orange-strong dark:text-accent hover:underline shrink-0"
                  >
                    About <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Flagship Product (Compact & Visual) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <SponsoredProductShowcase />
      </section>

      {/* 3. What We Build (3 Clean Cards) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full space-y-6 sm:space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <Badge variant="accent">Services</Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-primary">
              What We Can Build for You
            </h2>
          </div>
          <Link
            href="/services"
            className="text-sm font-semibold text-brand-orange-strong dark:text-accent hover:underline inline-flex items-center gap-1"
          >
            View all services <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CORE_SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.href}
                href={service.href}
                className="group rounded-2xl border border-border bg-card p-6 space-y-4 shadow-warm-sm hover:shadow-warm-md hover:border-brand-orange/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3.5">
                  <AnimatedFeatureIcon motion={service.motion} tone={service.tone} size="lg">
                    <Icon className="h-6 w-6" />
                  </AnimatedFeatureIcon>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-text-primary group-hover:text-brand-orange-strong dark:group-hover:text-accent transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {service.summary}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-text-primary group-hover:text-brand-orange-strong dark:group-hover:text-accent transition-colors pt-1">
                  {service.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Our Work / Ready-to-Add Project Showcase */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full space-y-6 sm:space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <Badge variant="accent">Our Work</Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-primary">
              Projects We&apos;ve Built
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="text-sm font-semibold text-brand-orange-strong dark:text-accent hover:underline inline-flex items-center gap-1"
          >
            See all projects <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {FEATURED_PROJECTS.slice(0, 3).map((project) => (
            <article
              key={project.id}
              className="group rounded-2xl border border-border bg-card overflow-hidden shadow-warm-sm hover:shadow-warm-md hover:border-border-hover transition-all flex flex-col justify-between"
            >
              {project.image && (
                <div className="relative aspect-[16/9] w-full bg-surface-muted border-b border-border overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    fill
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              )}

              <div className="p-5 sm:p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-brand-orange-strong dark:text-accent">
                      {project.category}
                    </span>
                    <Badge variant={project.status === "Live" ? "accent" : "outline"} className="text-[11px]">
                      {project.status}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-bold text-text-primary">
                    {project.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed line-clamp-2">
                    {project.shortSummary}
                  </p>
                </div>

                <div className="pt-3 mt-2 border-t border-border/70 flex items-center justify-between gap-2">
                  <Link
                    href={project.detailsHref || `/portfolio#${project.id}`}
                    className="text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {project.detailsLabel || "Read more"}
                  </Link>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-orange-strong dark:text-accent hover:underline"
                    >
                      {project.ctaLabel || "Visit Live"}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}

          {/* Ready-to-add showcase slot for the next project */}
          <div className="rounded-2xl border-2 border-dashed border-border bg-card/60 p-6 sm:p-8 flex flex-col items-center justify-center text-center space-y-3 min-h-[240px]">
            <AnimatedFeatureIcon motion="pulse" tone="neutral" size="lg">
              <Plus className="h-6 w-6 text-brand-orange-strong dark:text-accent" />
            </AnimatedFeatureIcon>
            <div className="space-y-1 max-w-xs">
              <h3 className="text-lg font-bold text-text-primary">
                Next Project Coming Soon
              </h3>
              <p className="text-sm text-text-secondary">
                We&apos;re adding another live project here soon. Have one in mind?
              </p>
            </div>
            <Button variant="outline" size="sm" asChild className="rounded-xl mt-1 bg-card min-h-[40px]">
              <Link href="/get-a-quote">
                Start yours
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us (4 Short Icon Cards) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full space-y-6">
        <div className="text-center space-y-1.5 max-w-xl mx-auto">
          <Badge variant="accent">Why Us</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-primary">
            Easy to Work With
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-border bg-card p-5 space-y-3 text-center flex flex-col items-center shadow-warm-sm hover:border-brand-orange/35 transition-all"
              >
                <AnimatedFeatureIcon motion={item.motion} tone={item.tone} size="md">
                  <Icon className="h-5 w-5" />
                </AnimatedFeatureIcon>
                <h3 className="text-base font-bold text-text-primary">{item.title}</h3>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Simple 3-Step Process */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full space-y-6">
        <div className="text-center space-y-1.5 max-w-xl mx-auto">
          <Badge variant="accent">How It Works</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-primary">
            From Idea to Live in 3 Steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SIMPLE_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="group rounded-2xl border border-border bg-card p-6 space-y-3 shadow-warm-sm hover:border-border-hover transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-brand-orange-strong dark:text-accent">
                    Step {item.step}
                  </span>
                  <AnimatedFeatureIcon motion="float" tone="orange" size="sm">
                    <Icon className="h-4 w-4" />
                  </AnimatedFeatureIcon>
                </div>
                <h3 className="text-lg font-bold text-text-primary">{item.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6.5 About Us Visual Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-warm-sm grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-border bg-[#FAF5ED]">
              <Image
                src="/images/illustrations/studio-about.jpg"
                alt="Projukti Labs warm studio desk illustration"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-4">
            <Badge variant="accent">About Us</Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary leading-snug">
              Small, Hands-On Team. Real Care.
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-xl">
              Founded by Md Parvezul Islam, Projukti Labs builds fast websites, online stores, and ready-to-use community apps—always explained in simple words so you feel confident every step of the way.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button variant="outline" asChild className="rounded-xl bg-card min-h-[42px]">
                <Link href="/about">
                  More About Us
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="ghost" asChild className="rounded-xl min-h-[42px]">
                <Link href="/founder">Meet the Founder</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Minimal Final CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="rounded-3xl border border-brand-orange/30 dark:border-accent/35 bg-card/95 p-7 sm:p-12 text-center space-y-5 shadow-warm-md">
          <div className="mx-auto max-w-xl space-y-2">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-text-primary">
              Ready to Start Your Project?
            </h2>
            <p className="text-sm sm:text-base text-text-secondary">
              Send a short message and we&apos;ll reply within 24 hours with a clear plan and price.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button size="lg" variant="primary" asChild className="w-full sm:w-auto rounded-xl min-h-[44px]">
              <Link href="/get-a-quote">
                Get a Free Quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto rounded-xl bg-card min-h-[44px]">
              <Link href="/contact">Message Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

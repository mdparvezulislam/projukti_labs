import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedFeatureIcon } from "@/components/ui/animated-feature-icon";
import {
  ArrowUpRight,
  Zap,
  ShieldCheck,
  Truck,
  MousePointerClick,
  ChevronRight,
  Store,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Zap,
    title: "Loads Fast",
    description: "Opens quickly on mobile so shoppers stay and order.",
    tone: "orange" as const,
    motion: "pulse" as const,
  },
  {
    icon: ShieldCheck,
    title: "Spots Risky Orders",
    description: "Checks past courier history to cut down fake orders.",
    tone: "green" as const,
    motion: "glow" as const,
  },
  {
    icon: Truck,
    title: "1-Click Courier",
    description: "Send parcels with Steadfast or Pathao in seconds.",
    tone: "blue" as const,
    motion: "float" as const,
  },
  {
    icon: MousePointerClick,
    title: "Simple Checkout",
    description: "Easy phone-friendly form that takes only seconds.",
    tone: "amber" as const,
    motion: "bounce" as const,
  },
];

export function SponsoredProductShowcase() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-brand-orange/35 bg-card/95 p-5 sm:p-8 shadow-warm-md">
      <div className="space-y-6">
        {/* Compact Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-border/70 pb-5">
          <div className="space-y-2 max-w-2xl">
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

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-primary leading-tight">
              Projukti Landing
            </h2>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              Our ready-to-use online store builder made for Facebook sellers and cash-on-delivery shops in Bangladesh.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Button size="lg" variant="primary" asChild className="rounded-xl px-5 h-11 text-sm font-bold min-h-[44px]">
              <a href="https://lp.projuktilabs.tech" target="_blank" rel="noopener noreferrer">
                Open Live Site
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild className="rounded-xl px-5 h-11 bg-card text-sm font-semibold min-h-[44px]">
              <Link href="/services/projukti-landing">
                Pricing &amp; Details
                <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Visual Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-border overflow-hidden bg-surface-muted/40 shadow-warm-sm">
              <div className="relative aspect-[16/10] w-full bg-surface">
                <Image
                  src="/images/products/projukti-landing/dashboard-orders.webp"
                  alt="Projukti Landing simple order dashboard"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-border/80 bg-surface-muted/40 p-4 space-y-2.5 hover:border-brand-orange/40 hover:bg-card transition-all"
                >
                  <AnimatedFeatureIcon motion={item.motion} tone={item.tone} size="sm">
                    <Icon className="h-4 w-4" />
                  </AnimatedFeatureIcon>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-text-primary">{item.title}</h3>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

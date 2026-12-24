import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedFeatureIcon } from "@/components/ui/animated-feature-icon";
import { AccordionItem } from "@/components/ui/accordion";
import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Truck,
  MousePointerClick,
  Globe,
  BarChart3,
  Store,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Projukti Landing — Online Store Builder",
  description:
    "Launch fast product pages for your online business. Spot risky orders early, send parcels in one click, and manage daily orders easily.",
};

const FEATURES = [
  {
    icon: Zap,
    tone: "orange" as const,
    motion: "pulse" as const,
    title: "Opens Instantly",
    desc: "Fast pages on mobile data so customers don't leave before ordering.",
  },
  {
    icon: ShieldCheck,
    tone: "green" as const,
    motion: "glow" as const,
    title: "Spots Fake Orders",
    desc: "Checks a buyer's past courier record so you can avoid costly returns.",
  },
  {
    icon: Truck,
    tone: "blue" as const,
    motion: "float" as const,
    title: "1-Click Courier Booking",
    desc: "Send confirmed orders straight to Steadfast or Pathao in seconds.",
  },
  {
    icon: MousePointerClick,
    tone: "amber" as const,
    motion: "bounce" as const,
    title: "Easy Phone Checkout",
    desc: "A short, clean order form that takes just seconds to finish.",
  },
  {
    icon: BarChart3,
    tone: "orange" as const,
    motion: "wiggle" as const,
    title: "Clear Ad Results",
    desc: "See which Facebook ads actually bring real customer orders.",
  },
  {
    icon: Globe,
    tone: "green" as const,
    motion: "float" as const,
    title: "Your Own Domain Name",
    desc: "Run your store on your own brand name with built-in security.",
  },
];

const PLANS = [
  {
    name: "Starter",
    price: "৳ 990",
    period: "/ month",
    desc: "For new sellers launching their first product page.",
    items: [
      "Up to 3 active product pages",
      "Simple mobile order form",
      "Order dashboard & status tracking",
      "Standard email & chat support",
    ],
    cta: "Start on lp.projuktilabs.tech",
    href: "https://lp.projuktilabs.tech",
    external: true,
    featured: false,
  },
  {
    name: "Growth Brand",
    price: "৳ 1,990",
    period: "/ month",
    desc: "For active Facebook sellers running daily ads.",
    items: [
      "Unlimited product pages",
      "Risky order check before dispatch",
      "1-click Steadfast & Pathao booking",
      "Use your own brand domain name",
    ],
    cta: "Visit Live Platform",
    href: "https://lp.projuktilabs.tech",
    external: true,
    featured: true,
  },
  {
    name: "Custom Setup",
    price: "Custom",
    period: "",
    desc: "We design and set up your pages for you.",
    items: [
      "Done-for-you page design & copy",
      "Full ad tracking setup & testing",
      "Courier & delivery zone setup",
      "Direct personal onboarding",
    ],
    cta: "Ask for Setup",
    href: "/get-a-quote?service=projukti-landing",
    external: false,
    featured: false,
  },
];

const FAQS = [
  {
    q: "Do I need to know how to code?",
    a: "Not at all. Everything is made for normal business owners. You can update prices, photos, and orders from a simple dashboard.",
  },
  {
    q: "Can I use my own domain like myshop.com?",
    a: "Yes. You can connect your own brand domain easily with free built-in security.",
  },
  {
    q: "How does the risky order check help me?",
    a: "Before you pack and ship a parcel, you can see if that buyer has a history of returning parcels, helping you save delivery costs.",
  },
];

export default function ProjuktiLandingServicePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-12 sm:space-y-16">
      {/* Hero */}
      <div className="max-w-3xl space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent" className="gap-1.5">
            <Store className="h-3.5 w-3.5" />
            Live Store Builder
          </Badge>
          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/15 px-2.5 py-0.5 rounded-full border border-emerald-200/80 dark:border-emerald-500/30">
            lp.projuktilabs.tech
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
          Projukti Landing
        </h1>

        <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
          A simple, fast online store builder made for Facebook sellers and cash-on-delivery shops in Bangladesh.
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <Button size="lg" variant="primary" asChild className="rounded-xl min-h-[44px]">
            <a href="https://lp.projuktilabs.tech" target="_blank" rel="noopener noreferrer">
              Open Live Site
              <ArrowUpRight className="ml-1.5 h-4 w-4" />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-xl bg-card min-h-[44px]">
            <Link href="#plans">See Plans</Link>
          </Button>
        </div>
      </div>

      {/* Preview Image */}
      <div className="rounded-3xl border border-border bg-card p-3 sm:p-5 shadow-warm-md">
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-border bg-surface-muted">
          <Image
            src="/images/products/projukti-landing/dashboard-orders.webp"
            alt="Projukti Landing simple order management screen"
            fill
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 1100px"
          />
        </div>
      </div>

      {/* Features Grid */}
      <div className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
          What Makes It Easy
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group rounded-2xl border border-border bg-card p-5 space-y-3 shadow-warm-sm hover:border-brand-orange/40 transition-all"
              >
                <AnimatedFeatureIcon motion={f.motion} tone={f.tone} size="md">
                  <Icon className="h-5 w-5" />
                </AnimatedFeatureIcon>
                <h3 className="text-base font-bold text-text-primary">{f.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Plans */}
      <div id="plans" className="space-y-6 scroll-mt-24">
        <div className="space-y-1.5">
          <Badge variant="accent">Pricing</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
            Simple Monthly Plans
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border p-6 space-y-5 flex flex-col justify-between bg-card shadow-warm-sm ${
                plan.featured ? "border-brand-orange/60 ring-1 ring-brand-orange/25" : "border-border"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-text-primary">{plan.name}</h3>
                  {plan.featured && <Badge variant="accent">Most Popular</Badge>}
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-text-primary">{plan.price}</span>
                  {plan.period && <span className="text-sm text-text-muted">{plan.period}</span>}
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
                {plan.external ? (
                  <a href={plan.href} target="_blank" rel="noopener noreferrer">
                    {plan.cta}
                    <ArrowUpRight className="ml-1.5 h-4 w-4" />
                  </a>
                ) : (
                  <Link href={plan.href}>
                    {plan.cta}
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                )}
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-extrabold text-text-primary">Quick Questions</h2>
        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <AccordionItem key={faq.q} title={faq.q} defaultOpen={idx === 0}>
              <p className="text-sm text-text-secondary leading-relaxed">{faq.a}</p>
            </AccordionItem>
          ))}
        </div>
      </div>
    </div>
  );
}

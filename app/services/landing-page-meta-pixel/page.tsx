import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedFeatureIcon } from "@/components/ui/animated-feature-icon";
import { AccordionItem } from "@/components/ui/accordion";
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  Smartphone,
  BarChart3,
  MessageCircle,
} from "lucide-react";

export const metadata = {
  title: "Business & Product Websites",
  description:
    "Fast, mobile-friendly business and product landing pages built to turn visitors into real orders and messages.",
};

const BENEFITS = [
  {
    icon: Smartphone,
    tone: "orange" as const,
    motion: "float" as const,
    title: "Made for Phones",
    desc: "Clean layout that looks great and feels easy to tap on any screen.",
  },
  {
    icon: Zap,
    tone: "amber" as const,
    motion: "pulse" as const,
    title: "Fast Loading",
    desc: "Opens quickly so people from Facebook ads don't close the page.",
  },
  {
    icon: BarChart3,
    tone: "blue" as const,
    motion: "wiggle" as const,
    title: "Accurate Ad Tracking",
    desc: "Know which ads bring real messages and sales, so you spend wisely.",
  },
  {
    icon: MessageCircle,
    tone: "green" as const,
    motion: "bounce" as const,
    title: "Easy Contact & Orders",
    desc: "Clear call, WhatsApp, or order buttons right where buyers look.",
  },
];

const PACKAGES = [
  {
    name: "Starter Page",
    price: "৳ 12,000",
    desc: "One clean page for a single product or service.",
    items: [
      "Mobile-friendly custom layout",
      "WhatsApp, call & order form",
      "Basic visitor tracking setup",
      "Delivery in 5–7 days",
    ],
    featured: false,
  },
  {
    name: "Conversion Pro",
    price: "৳ 22,000",
    desc: "Best for businesses running regular Facebook or Google ads.",
    items: [
      "Full persuasive product page",
      "Complete ad & purchase tracking",
      "Fast image & speed setup",
      "Free checkup after launch",
    ],
    featured: true,
  },
  {
    name: "Multi-Page Website",
    price: "৳ 40,000+",
    desc: "A full company site with up to 6 clean pages.",
    items: [
      "Home, About, Services & Contact",
      "Easy way to edit text later",
      "Search-friendly page titles",
      "Training & friendly handover",
    ],
    featured: false,
  },
];

export default function LandingPageMetaPixelPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-12 sm:space-y-16">
      <div className="max-w-3xl space-y-4">
        <Badge variant="accent">Websites</Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
          Business &amp; Product Websites
        </h1>
        <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
          Clean, fast pages built to explain what you offer simply and turn visitors into paying customers.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Button size="lg" variant="primary" asChild className="rounded-xl min-h-[44px]">
            <Link href="/get-a-quote?service=landing-page-meta-pixel">
              Get a Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-xl bg-card min-h-[44px]">
            <Link href="#packages">See Packages</Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {BENEFITS.map((b) => {
          const Icon = b.icon;
          return (
            <div
              key={b.title}
              className="group rounded-2xl border border-border bg-card p-5 space-y-3 shadow-warm-sm"
            >
              <AnimatedFeatureIcon motion={b.motion} tone={b.tone} size="md">
                <Icon className="h-5 w-5" />
              </AnimatedFeatureIcon>
              <h2 className="text-base font-bold text-text-primary">{b.title}</h2>
              <p className="text-sm text-text-secondary leading-relaxed">{b.desc}</p>
            </div>
          );
        })}
      </div>

      <div id="packages" className="space-y-6 scroll-mt-24">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
          Packages &amp; Pricing
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-3xl border bg-card p-6 space-y-5 flex flex-col justify-between shadow-warm-sm ${
                pkg.featured ? "border-brand-orange/60 ring-1 ring-brand-orange/25" : "border-border"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-text-primary">{pkg.name}</h3>
                  {pkg.featured && <Badge variant="accent">Popular</Badge>}
                </div>
                <p className="text-3xl font-extrabold text-text-primary">{pkg.price}</p>
                <p className="text-sm text-text-secondary">{pkg.desc}</p>
                <ul className="space-y-2 text-sm text-text-secondary pt-2">
                  {pkg.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Button
                variant={pkg.featured ? "primary" : "outline"}
                asChild
                className="w-full rounded-xl min-h-[44px]"
              >
                <Link href="/get-a-quote?service=landing-page-meta-pixel">
                  Choose {pkg.name}
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-extrabold text-text-primary">Quick Questions</h2>
        <AccordionItem title="Will I own the website completely?" defaultOpen>
          <p className="text-sm text-text-secondary leading-relaxed">
            Yes. Once the project is done, everything belongs 100% to you with no lock-in.
          </p>
        </AccordionItem>
        <AccordionItem title="Can you help if I don't have website text ready?">
          <p className="text-sm text-text-secondary leading-relaxed">
            Yes! Just tell us about your business and we&apos;ll help write clear, simple text for your page.
          </p>
        </AccordionItem>
      </div>
    </div>
  );
}

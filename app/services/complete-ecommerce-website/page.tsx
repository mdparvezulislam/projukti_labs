import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedFeatureIcon } from "@/components/ui/animated-feature-icon";
import { AccordionItem } from "@/components/ui/accordion";
import {
  ArrowRight,
  CheckCircle2,
  ShoppingBag,
  CreditCard,
  Truck,
  LayoutDashboard,
} from "lucide-react";

export const metadata = {
  title: "Complete Online Stores",
  description:
    "Easy-to-manage online shops with bKash, Nagad, card payments, cash on delivery, and zero sales commission.",
};

const FEATURES = [
  {
    icon: ShoppingBag,
    tone: "orange" as const,
    motion: "bounce" as const,
    title: "Easy Shopping",
    desc: "Clean product pages and a short checkout so buyers finish ordering fast.",
  },
  {
    icon: CreditCard,
    tone: "green" as const,
    motion: "float" as const,
    title: "All Payment Options",
    desc: "Accept Cash on Delivery, bKash, Nagad, and cards smoothly.",
  },
  {
    icon: Truck,
    tone: "blue" as const,
    motion: "wiggle" as const,
    title: "Courier Ready",
    desc: "Book parcels with local couriers quickly and track every delivery.",
  },
  {
    icon: LayoutDashboard,
    tone: "amber" as const,
    motion: "pulse" as const,
    title: "Simple Store Panel",
    desc: "Add products, check daily sales, and update order statuses from your phone.",
  },
];

const PACKAGES = [
  {
    name: "Starter Shop",
    price: "৳ 35,000",
    desc: "Everything a small brand needs to start selling online.",
    items: [
      "Clean product catalog & cart",
      "Cash on Delivery & bKash ready",
      "Simple order management panel",
      "0% commission on your sales",
    ],
    featured: false,
  },
  {
    name: "Growth Store",
    price: "৳ 60,000",
    desc: "For busy shops wanting smoother payments and shipping.",
    items: [
      "Full online payment gateway setup",
      "Courier booking & SMS order alerts",
      "Discount codes & customer list",
      "Speed & ad tracking included",
    ],
    featured: true,
  },
  {
    name: "Custom Store",
    price: "Custom",
    desc: "Tailored features for larger catalogs or unique workflows.",
    items: [
      "Custom order & stock rules",
      "Multiple staff accounts",
      "Dedicated setup & training",
      "Priority ongoing support",
    ],
    featured: false,
  },
];

export default function CompleteEcommercePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-12 sm:space-y-16">
      <div className="max-w-3xl space-y-4">
        <Badge variant="accent">Online Stores</Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
          Complete Online Stores
        </h1>
        <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
          Your own shop with no sales commission—easy for your customers to buy from and easy for you to run every day.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Button size="lg" variant="primary" asChild className="rounded-xl min-h-[44px]">
            <Link href="/get-a-quote?service=complete-ecommerce-website">
              Start Your Store
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-xl bg-card min-h-[44px]">
            <Link href="#packages">See Packages</Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FEATURES.map((f) => {
          const Icon = f.icon;
          return (
            <div
              key={f.title}
              className="group rounded-2xl border border-border bg-card p-5 space-y-3 shadow-warm-sm"
            >
              <AnimatedFeatureIcon motion={f.motion} tone={f.tone} size="md">
                <Icon className="h-5 w-5" />
              </AnimatedFeatureIcon>
              <h2 className="text-base font-bold text-text-primary">{f.title}</h2>
              <p className="text-sm text-text-secondary leading-relaxed">{f.desc}</p>
            </div>
          );
        })}
      </div>

      <div id="packages" className="space-y-6 scroll-mt-24">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
          Store Packages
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
                <Link href="/get-a-quote?service=complete-ecommerce-website">
                  Request {pkg.name}
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-extrabold text-text-primary">Quick Questions</h2>
        <AccordionItem title="Do you take a cut from my orders?" defaultOpen>
          <p className="text-sm text-text-secondary leading-relaxed">
            No. You keep 100% of every sale you make through your store.
          </p>
        </AccordionItem>
        <AccordionItem title="Can I add products myself from my phone?">
          <p className="text-sm text-text-secondary leading-relaxed">
            Yes. You get a clean, easy dashboard to add photos, prices, and stock anytime.
          </p>
        </AccordionItem>
      </div>
    </div>
  );
}

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AccordionItem } from "@/components/ui/accordion";
import { ArrowRight, HelpCircle } from "lucide-react";

export const metadata = {
  title: "FAQ",
  description:
    "Simple, clear answers about pricing, timelines, ownership, and ongoing support.",
};

const FAQ_GROUPS = [
  {
    category: "Getting Started",
    items: [
      {
        q: "How do we start a project?",
        a: "Send us a short message or fill out the quote form. We'll reply within 24 hours with a simple plan, price, and timeline.",
      },
      {
        q: "I don't know much about websites. Can you still help?",
        a: "Yes! Most of our clients are business owners, not tech experts. We explain everything in simple words and handle the hard parts for you.",
      },
      {
        q: "How long does it take to finish a website?",
        a: "A single product page usually takes 5 to 7 days. A full online store usually takes 2 to 4 weeks, depending on your needs.",
      },
    ],
  },
  {
    category: "Pricing & Ownership",
    items: [
      {
        q: "Are there any hidden fees or sales commissions?",
        a: "No. You agree to a clear price before we start, and we never take a percentage of your store sales.",
      },
      {
        q: "How can I pay?",
        a: "We accept bKash, Nagad, bank transfer, and international cards for global clients.",
      },
      {
        q: "Do I own my website after it is built?",
        a: "Yes. Once the project is completed, your website, domain, and store data belong 100% to you.",
      },
    ],
  },
  {
    category: "After Launch",
    items: [
      {
        q: "Can I update products or text myself later?",
        a: "Yes. We give you a simple dashboard so you can change photos, prices, and orders easily from your phone.",
      },
      {
        q: "Do you offer support after launch?",
        a: "Yes. We offer optional monthly care plans for backups, safety checks, and quick updates whenever you need help.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-10 sm:space-y-12">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <Badge variant="accent">FAQ</Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary">
          Common Questions
        </h1>
        <p className="text-text-secondary text-sm sm:text-base">
          Short, honest answers about working with us.
        </p>
      </div>

      <div className="space-y-8">
        {FAQ_GROUPS.map((group, gIdx) => (
          <div key={group.category} className="space-y-3">
            <h2 className="text-lg font-bold text-text-primary flex items-center gap-2 pb-2 border-b border-border">
              <HelpCircle className="h-5 w-5 text-brand-orange-strong dark:text-accent" />
              {group.category}
            </h2>
            <div className="space-y-3">
              {group.items.map((item, iIdx) => (
                <AccordionItem
                  key={item.q}
                  title={item.q}
                  defaultOpen={gIdx === 0 && iIdx === 0}
                >
                  <p className="text-sm text-text-secondary leading-relaxed">{item.a}</p>
                </AccordionItem>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-border bg-card p-7 sm:p-10 text-center space-y-4 shadow-warm-sm">
        <h2 className="text-2xl font-extrabold text-text-primary">
          Still Have a Question?
        </h2>
        <p className="text-sm sm:text-base text-text-secondary max-w-md mx-auto">
          Send us a message anytime. We&apos;re happy to help.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button size="lg" variant="primary" asChild className="rounded-xl min-h-[44px]">
            <Link href="/contact">
              Message Us
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-xl bg-card min-h-[44px]">
            <Link href="/get-a-quote">Get a Quote</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

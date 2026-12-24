import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/forms/contact-form";
import { Mail, Clock, MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Contact Us",
  description:
    "Send a quick message about your website, online store, or project idea. We reply within 24 hours.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-10">
      <div className="max-w-2xl space-y-3">
        <Badge variant="accent">Contact</Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary">
          Say Hello
        </h1>
        <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
          Have a question or a project idea? Send us a short message and we&apos;ll reply within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-border bg-card p-6 space-y-5 shadow-warm-sm">
            <h2 className="text-base font-bold text-text-primary border-b border-border pb-3">
              Quick Details
            </h2>

            <div className="space-y-4 text-sm text-text-secondary">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-brand-orange-strong dark:text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-text-primary">Email</p>
                  <a
                    href="mailto:contact@projuktilabs.tech"
                    className="text-brand-orange-strong dark:text-accent hover:underline"
                  >
                    contact@projuktilabs.tech
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-brand-orange-strong dark:text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-text-primary">Hours</p>
                  <p>Sunday – Thursday, 10 AM – 7 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-brand-orange-strong dark:text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-text-primary">Location</p>
                  <p>Bangladesh · Serving local &amp; global clients</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-brand-orange-strong dark:text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-text-primary">Private &amp; Safe</p>
                  <p>Your details and ideas stay strictly confidential.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface-muted/50 p-6 space-y-3">
            <h3 className="font-bold text-text-primary text-sm">Want a Price Estimate?</h3>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              Share your project goals and budget using our short quote form.
            </p>
            <Button variant="outline" size="sm" asChild className="w-full rounded-xl bg-card min-h-[42px]">
              <Link href="/get-a-quote">
                Open Quote Form
                <ArrowRight className="ml-2 h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

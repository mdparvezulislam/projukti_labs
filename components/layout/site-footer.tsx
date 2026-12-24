"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteFooter() {
  const pathname = usePathname();
  const currentYear = 2026;

  // Hide the public footer on all admin routes
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="border-t border-border bg-surface text-text-secondary mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-3">
            <Link href="/" className="flex items-center gap-2 font-bold text-text-primary text-lg">
              <span className="text-brand-orange-strong dark:text-accent font-black">PL</span>
              <span>Projukti Labs</span>
            </Link>
            <p className="text-sm text-text-muted leading-relaxed">
              Clean, fast websites, online shops, and practical business tools—made easy to understand and use.
            </p>
            <p className="text-xs text-text-muted">
              Founded by{" "}
              <Link
                href="/founder"
                className="text-text-primary hover:text-brand-orange-strong dark:hover:text-accent font-semibold transition-colors"
              >
                Md Parvezul Islam
              </Link>
            </p>
          </div>

          {/* Services */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Services
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/services/projukti-landing"
                  className="text-brand-orange-strong dark:text-accent font-semibold hover:underline"
                >
                  Projukti Landing
                </Link>
              </li>
              <li>
                <Link href="/services/landing-page-meta-pixel" className="hover:text-text-primary transition-colors">
                  Business &amp; Product Websites
                </Link>
              </li>
              <li>
                <Link href="/services/complete-ecommerce-website" className="hover:text-text-primary transition-colors">
                  Complete Online Stores
                </Link>
              </li>
              <li>
                <Link href="/services/website-maintenance" className="hover:text-text-primary transition-colors">
                  Website Care &amp; Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/portfolio" className="hover:text-text-primary transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/founder" className="hover:text-text-primary transition-colors">
                  Founder
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-text-primary transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Start a Project
            </h4>
            <p className="text-sm text-text-muted leading-relaxed">
              Have an idea? Share a few details and we&apos;ll reply within 24 hours.
            </p>
            <div className="pt-1">
              <Link
                href="/get-a-quote"
                className="inline-flex items-center text-sm font-semibold text-brand-orange-strong dark:text-accent hover:underline underline-offset-4"
              >
                Get a Free Quote &rarr;
              </Link>
            </div>
            <p className="text-xs text-text-muted pt-1">
              <a
                href="mailto:contact@projuktilabs.tech"
                className="hover:text-brand-orange-strong dark:hover:text-accent transition-colors"
              >
                contact@projuktilabs.tech
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-border/60 pt-5 flex flex-col sm:flex-row items-center justify-between text-xs text-text-muted gap-3">
          <p>&copy; {currentYear} Projukti Labs. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/contact" className="hover:text-text-secondary">
              Contact &amp; Support
            </Link>
            <Link href="/faq" className="hover:text-text-secondary">
              Help &amp; FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedFeatureIcon } from "@/components/ui/animated-feature-icon";
import { SHOWCASE_PROJECTS } from "@/lib/projects";
import { ArrowRight, ArrowUpRight, CheckCircle2, Plus } from "lucide-react";

export const metadata = {
  title: "Our Work",
  description:
    "Explore websites, online shops, and practical tools built by Projukti Labs.",
};

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-10 sm:space-y-14">
      {/* Header */}
      <div className="max-w-2xl space-y-3">
        <div className="flex items-center gap-2">
          <Badge variant="accent">Our Work</Badge>
          <Badge variant="outline">{SHOWCASE_PROJECTS.length} Projects</Badge>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
          Projects We&apos;ve Built
        </h1>
        <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
          Real websites, online shops, and helpful tools designed to be fast and simple to use.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
        {SHOWCASE_PROJECTS.map((project) => (
          <article
            key={project.id}
            id={project.id}
            className="group rounded-3xl border border-border bg-card overflow-hidden shadow-warm-sm hover:shadow-warm-md hover:border-border-hover transition-all flex flex-col justify-between scroll-mt-24"
          >
            {project.image && (
              <div className="relative aspect-[16/9] w-full bg-surface-muted border-b border-border overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.imageAlt || project.title}
                  fill
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            )}

            <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-brand-orange-strong dark:text-accent">
                    {project.category}
                  </span>
                  <Badge variant={project.status === "Live" ? "accent" : "outline"} className="text-[11px]">
                    {project.status}
                  </Badge>
                </div>

                <h2 className="text-2xl font-extrabold text-text-primary">
                  {project.title}
                </h2>

                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {project.shortSummary}
                </p>

                <ul className="space-y-1.5 text-sm text-text-secondary pt-1">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 mt-2 border-t border-border/70 flex items-center justify-between gap-3">
                <span className="text-xs text-text-muted font-medium truncate">
                  {project.domain || "Projukti Labs"}
                </span>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {project.detailsHref && (
                    <Button variant="primary" size="sm" asChild className="rounded-xl min-h-[38px]">
                      <Link href={project.detailsHref}>
                        {project.detailsLabel || "Read more"}
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  )}
                  {project.liveUrl && (
                    <Button variant="outline" size="sm" asChild className="rounded-xl bg-card min-h-[38px]">
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        {project.ctaLabel || "Open Live Site"}
                        <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* Ready-to-add slot for the user's next project */}
        <div className="rounded-3xl border-2 border-dashed border-border bg-card/60 p-8 sm:p-10 flex flex-col items-center justify-center text-center space-y-4 min-h-[280px]">
          <AnimatedFeatureIcon motion="pulse" tone="neutral" size="lg">
            <Plus className="h-6 w-6 text-brand-orange-strong dark:text-accent" />
          </AnimatedFeatureIcon>
          <div className="space-y-1.5 max-w-sm">
            <h2 className="text-xl font-bold text-text-primary">
              More Projects Coming Soon
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              This spot is ready for our next project showcase. Want to build yours with us?
            </p>
          </div>
          <Button variant="primary" size="sm" asChild className="rounded-xl min-h-[42px] px-5">
            <Link href="/get-a-quote">
              Start a Project
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

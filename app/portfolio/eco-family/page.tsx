import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedFeatureIcon } from "@/components/ui/animated-feature-icon";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Download,
  FileSpreadsheet,
  Globe,
  HandHeart,
  HeartHandshake,
  Lock,
  MessageSquare,
  Moon,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Users,
  Vote,
  Wallet,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Eco Family — পরিবার ও সমিতি ম্যানেজমেন্ট অ্যাপ",
  description:
    "একটি পরিবার, একটি সমিতি, স্বচ্ছ হিসাব। মাসিক চাঁদা, বার্ষিক ফি, অনুদান, কল্যাণ সহায়তা, ভোটিং ও রিপোর্ট—সব এক অ্যাপে। চাইলে কিনে নিজের মতো পরিবর্তন করে নিতে পারবেন।",
};

const QUICK_STATS = [
  { label: "ভার্সন", value: "v2.0.0" },
  { label: "ব্যবহারের মাধ্যম", value: "Android · iPhone · Web" },
  { label: "ভাষা", value: "বাংলা ও ইংরেজি" },
  { label: "কাস্টমাইজেশন", value: "১০০% পরিবর্তনযোগ্য" },
];

const FEATURE_GROUPS = [
  {
    icon: Wallet,
    tone: "green" as const,
    motion: "float" as const,
    title: "মাসিক চাঁদা ও বার্ষিক ফি",
    points: [
      "প্রতি মাসের নির্ধারিত চাঁদা (যেমন ৳১,০০০) ও বার্ষিক ফি সহজ হিসাব।",
      "নতুন মাস শুরু হলে সবার বকেয়া তৈরি ও সময়মতো মনে করিয়ে দেওয়ার নোটিফিকেশন।",
      "পুরনো মাসের হিসাব কখনো বদলায় না—ভবিষ্যতের চাঁদা সহজেই আপডেট করা যায়।",
    ],
  },
  {
    icon: ShieldCheck,
    tone: "orange" as const,
    motion: "glow" as const,
    title: "সহজ পেমেন্ট ও স্ক্রিনশট যাচাই",
    points: [
      "ক্যাশ, বিকাশ, নগদ, রকেট বা ব্যাংক—সব মাধ্যমে সদস্য নিজেই পেমেন্ট জমা দিতে পারেন।",
      "লেনদেন নম্বর ও স্ক্রিনশট দেখে অ্যাডমিন ১ ক্লিকে অনুমোদন বা বাতিল করতে পারেন।",
      "প্রতিটি অনুমোদিত পেমেন্টে স্বয়ংক্রিয় রসিদ (R001, R002...) ও প্রিন্ট সুবিধা।",
    ],
  },
  {
    icon: Users,
    tone: "blue" as const,
    motion: "bounce" as const,
    title: "সদস্য তালিকা ও সঞ্চয় ডিরেক্টরি",
    points: [
      "নতুন সদস্য যোগ করলে অটোমেটিক আইডি (EF-001, EF-002...) তৈরি হয়।",
      "পূর্বের জমানো টাকা (অ্যাপ চালুর আগে) এককালীন যুক্ত করার নিরাপদ সুবিধা।",
      "এক নজরে কে কত জমা দিয়েছেন এবং কার কত বকেয়া আছে দেখা যায়।",
    ],
  },
  {
    icon: HandHeart,
    tone: "amber" as const,
    motion: "wiggle" as const,
    title: "ঐচ্ছিক অনুদান ও ক্যাম্পেইন",
    points: [
      "মসজিদ/মাদ্রাসা, অসহায় সহায়তা, চিকিৎসা বা ত্রাণের জন্য যেকোনো পরিমাণ অনুদান।",
      "নিজের সঞ্চয় ব্যালেন্স থেকে অথবা নতুন জমা হিসেবে দেওয়ার সুবিধা।",
      "চাইলে নিজের নাম গোপন রেখে অনুদান এবং আলাদা রসিদ (D001, D002...)।",
    ],
  },
  {
    icon: HeartHandshake,
    tone: "rose" as const,
    motion: "float" as const,
    title: "কল্যাণ ও জরুরি সহায়তা",
    points: [
      "চিকিৎসা, শিক্ষা, দুর্ঘটনা বা জরুরি প্রয়োজনে সরাসরি সহায়তার আবেদন।",
      "আবেদন জমা → যাচাই → অনুমোদন → বিতরণ—প্রতিটি ধাপের পরিষ্কার হিসাব।",
      "প্রকৃত টাকা বিতরণের আগে ফান্ড থেকে কোনো টাকা কাটা হয় না।",
    ],
  },
  {
    icon: ClipboardList,
    tone: "green" as const,
    motion: "pulse" as const,
    title: "স্বচ্ছ তহবিল ও অডিট হিসাব",
    points: [
      "মোট তহবিল = আগের জমা + মোট আয় − মোট খরচ—সবসময় নির্ভুল হিসাব।",
      "ভুল হলে চুপচাপ মুছে না ফেলে আলাদা রিভার্সাল এন্ট্রির মাধ্যমে সংশোধন।",
      "কে কখন কোন কাজ করেছেন তার সম্পূর্ণ ইতিহাস সংরক্ষিত থাকে।",
    ],
  },
  {
    icon: Vote,
    tone: "blue" as const,
    motion: "bounce" as const,
    title: "ভোটিং ও সিদ্ধান্ত গ্রহণ",
    points: [
      "সমিতির যেকোনো বিষয়ে ২ থেকে ৮টি অপশন দিয়ে সহজেই ভোট আয়োজন।",
      "প্রতিজন সদস্য একবার ভোট দিতে পারেন; লাইভ ফলাফল দেখা যায় সুন্দর বারে।",
      "নতুন ভোট শুরু হলে সবার ফোনে সাথে সাথে নোটিফিকেশন পৌঁছে যায়।",
    ],
  },
  {
    icon: MessageSquare,
    tone: "amber" as const,
    motion: "wiggle" as const,
    title: "পরামর্শ ও অভিযোগ বাক্স",
    points: [
      "মতামত সবার জন্য খোলা, আর অভিযোগ শুধু অ্যাডমিন ও সম্পাদকের জন্য গোপন।",
      "চাইলে পরিচয় গোপন রেখেও মতামত বা অভিযোগ পাঠানো যায়।",
      "অ্যাডমিনের উত্তর সরাসরি নোটিফিকেশন হিসেবে সদস্যের কাছে পৌঁছে যায়।",
    ],
  },
  {
    icon: CalendarDays,
    tone: "orange" as const,
    motion: "float" as const,
    title: "মিটিং ও জরুরি নোটিশ বোর্ড",
    points: [
      "মিটিংয়ের তারিখ, স্থান, আলোচ্য বিষয়, সিদ্ধান্ত ও উপস্থিতির তালিকা।",
      "গুরুত্বপূর্ণ নোটিশ পিন করে রাখা এবং কে পড়েছেন তা দেখার সুবিধা।",
      "নতুন নোটিশ প্রকাশ করলেই সব সদস্য সতর্কবার্তা পান।",
    ],
  },
  {
    icon: FileSpreadsheet,
    tone: "green" as const,
    motion: "pulse" as const,
    title: "রিপোর্ট, PDF ও Excel ডাউনলোড",
    points: [
      "মাসিক ও বার্ষিক আদায় রিপোর্ট, বকেয়া তালিকা ও আয়-ব্যয়ের হিসাব।",
      "এক ক্লিকে প্রিন্ট, PDF অথবা Excel (.xlsx) ফাইল হিসেবে সংরক্ষণ।",
      "বাংলা ও ইংরেজি—দুই ভাষাতেই পরিষ্কারভাবে সাজানো রিপোর্ট।",
    ],
  },
  {
    icon: Bell,
    tone: "blue" as const,
    motion: "wiggle" as const,
    title: "ফোন নোটিফিকেশন ও অটো আপডেট",
    points: [
      "পেমেন্ট অনুমোদন, ভোট, নোটিশ ও সহায়তার আপডেট ফোনেই চলে আসে।",
      "অ্যাপের ভেতর থেকেই ১ ক্লিকে নতুন ভার্সন আপডেট করার সুবিধা।",
      "চাইলে সেটিংস থেকে যেকোনো ধরনের নোটিফিকেশন চালু বা বন্ধ করা যায়।",
    ],
  },
  {
    icon: Lock,
    tone: "neutral" as const,
    motion: "glow" as const,
    title: "নিরাপত্তা, অফলাইন দেখা ও ব্যাকআপ",
    points: [
      "ফোন নম্বর দিয়ে দ্রুত প্রথমবার রেজিস্ট্রেশন ও অ্যাডমিন অনুমোদনে নিরাপত্তা।",
      "ইন্টারনেট না থাকলেও আগে লোড করা হিসাব শান্তিতে দেখা যায়।",
      "অ্যাডমিন ১ ক্লিকে পুরো ডেটার নিরাপদ ব্যাকআপ সংরক্ষণ ও ডাউনলোড করতে পারেন।",
    ],
  },
];

const ROLES = [
  {
    role: "সুপার অ্যাডমিন",
    summary: "পুরো সমিতির নিয়ন্ত্রণ: সদস্য অনুমোদন, দায়িত্ব বণ্টন, সেটিংস, চাঁদার হার পরিবর্তন, ব্যাকআপ ও সম্পূর্ণ হিসাব দেখা।",
  },
  {
    role: "কোষাধ্যক্ষ (Treasurer)",
    summary: "চাঁদা, বার্ষিক ফি ও অনুদান অনুমোদন, আয়-ব্যয়ের হিসাব রাখা, কল্যাণ সহায়তা বিতরণ ও রিপোর্ট তৈরি।",
  },
  {
    role: "সম্পাদক (Secretary)",
    summary: "সদস্য ব্যবস্থাপনা, মিটিং ও নোটিশ পরিচালনা, ভোটিং তৈরি, সহায়তার আবেদন যাচাই ও মতামতের উত্তর দেওয়া।",
  },
  {
    role: "সাধারণ সদস্য",
    summary: "নিজের হিসাব ও বকেয়া দেখা, পেমেন্ট ও অনুদান জমা দেওয়া, রসিদ ডাউনলোড, ভোট দেওয়া ও নোটিশ পড়া।",
  },
];

const DOWNLOADS = [
  {
    icon: Globe,
    title: "ওয়েব পোর্টাল (কম্পিউটার ও মোবাইল)",
    note: "যেকোনো ব্রাউজার থেকে সরাসরি ব্যবহার করুন",
    href: "https://eco.projuktilabs.tech/",
    label: "eco.projuktilabs.tech",
    primary: true,
  },
  {
    icon: Smartphone,
    title: "Android অ্যাপ (আধুনিক ফোন)",
    note: "সব নতুন Android ফোনের জন্য প্রস্তাবিত (arm64)",
    href: "https://github.com/mdparvezulislam/eco-family/releases/tag/latest",
    label: "ডাউনলোড করুন",
    primary: false,
  },
  {
    icon: Download,
    title: "Android অ্যাপ (পুরনো ফোন)",
    note: "পুরনো 32-বিট Android ফোনের জন্য (armv7)",
    href: "https://github.com/mdparvezulislam/eco-family/releases/tag/latest",
    label: "ডাউনলোড করুন",
    primary: false,
  },
  {
    icon: Smartphone,
    title: "iPhone / iOS অ্যাপ",
    note: "iPhone (iOS 15+) ব্যবহারকারীদের জন্য",
    href: "https://github.com/mdparvezulislam/eco-family/releases/tag/ios-latest",
    label: "রিলিজ দেখুন",
    primary: false,
  },
];

const CUSTOMIZATION_ITEMS = [
  "আপনার পরিবার, সমিতি বা সংগঠনের নিজের নাম, লোগো ও রঙ",
  "মাসিক চাঁদা ও বার্ষিক ফির পরিমাণ নিজের মতো নির্ধারণ",
  "যেকোনো নতুন ফিচার যোগ করা বা অপ্রয়োজনীয় অংশ বাদ দেওয়া",
  "আপনার নিজস্ব ডোমেইন ও সম্পূর্ণ ডেটার মালিকানা",
  "সদস্য ও অ্যাডমিনদের জন্য সহজ বাংলা ব্যবহার নির্দেশিকা ও সাপোর্ট",
];

export default function EcoFamilyShowcasePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-12 sm:space-y-16">
      {/* Back Breadcrumb */}
      <div>
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          সব প্রজেক্টে ফিরে যান
        </Link>
      </div>

      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700">
              লাইভ প্রজেক্ট · বিক্রয় ও কাস্টমাইজযোগ্য
            </Badge>
            <Badge variant="outline">Projukti Labs-এর তৈরি</Badge>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary leading-[1.18]">
            Eco Family
          </h1>

          <p className="text-lg sm:text-xl font-semibold text-emerald-700 dark:text-emerald-400">
            একটি পরিবার, একটি সমিতি, স্বচ্ছ হিসাব।
          </p>

          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            পরিবার, বন্ধুদের সঞ্চয় দল বা স্থানীয় সমিতি পরিচালনার জন্য তৈরি একটি সম্পূর্ণ অ্যাপ ও ওয়েব পোর্টাল।
            মাসিক চাঁদা, বার্ষিক ফি, অনুদান, কল্যাণ সহায়তা, ভোটিং ও রিপোর্ট—সবই পরিষ্কার ও সহজ বাংলায়।
          </p>

          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-500/10 p-4 text-sm text-text-primary leading-relaxed">
            <span className="font-bold">কিনে ব্যবহার করুন বা পরিবর্তন করান:</span>{" "}
            আপনি চাইলে এই প্রজেক্টটি সরাসরি কিনে আপনার সংগঠনের জন্য ব্যবহার করতে পারেন। নাম, লোগো, রঙ, চাঁদার পরিমাণ
            অথবা যেকোনো ফিচার আপনার প্রয়োজন অনুযায়ী পরিবর্তন করে দেওয়া যাবে।
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button size="lg" variant="primary" asChild className="rounded-xl min-h-[44px]">
              <a href="https://eco.projuktilabs.tech/" target="_blank" rel="noopener noreferrer">
                লাইভ ওয়েব পোর্টাল দেখুন
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild className="rounded-xl bg-card min-h-[44px]">
              <Link href="/get-a-quote?service=eco-family">
                কিনুন বা কাস্টমাইজ করুন
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-3xl border border-emerald-200/80 dark:border-emerald-500/30 bg-card p-3 sm:p-4 shadow-warm-lg overflow-hidden">
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#FAF5ED]">
              <Image
                src="/images/products/eco-family/cover.jpg"
                alt="Eco Family — একটি পরিবার, একটি সমিতি, স্বচ্ছ হিসাব"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {QUICK_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-card p-3 text-center shadow-warm-sm"
              >
                <p className="text-[11px] text-text-muted">{stat.label}</p>
                <p className="text-xs sm:text-sm font-bold text-text-primary mt-0.5 leading-snug">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Access & Downloads */}
      <section className="space-y-5">
        <div className="space-y-1.5">
          <Badge variant="accent">লাইভ ব্যবহার ও ডাউনলোড</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
            যেভাবে এখনই দেখে নিতে পারবেন
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DOWNLOADS.map((dl) => {
            const Icon = dl.icon;
            return (
              <a
                key={dl.title}
                href={dl.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group rounded-2xl border p-5 space-y-3 transition-all flex flex-col justify-between ${
                  dl.primary
                    ? "border-emerald-500/50 bg-emerald-50/50 dark:bg-emerald-500/10 hover:border-emerald-600 shadow-warm-sm"
                    : "border-border bg-card hover:border-brand-orange/40 shadow-warm-sm"
                }`}
              >
                <div className="space-y-2.5">
                  <AnimatedFeatureIcon
                    motion={dl.primary ? "pulse" : "float"}
                    tone={dl.primary ? "green" : "neutral"}
                    size="sm"
                  >
                    <Icon className="h-4 w-4" />
                  </AnimatedFeatureIcon>
                  <h3 className="text-sm font-bold text-text-primary leading-snug">
                    {dl.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">{dl.note}</p>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 pt-1">
                  {dl.label}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* Complete Feature List (Plain Bangla) */}
      <section className="space-y-6">
        <div className="space-y-1.5 max-w-2xl">
          <Badge variant="accent">সব সুবিধা এক নজরে</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
            একটি সমিতির যা যা দরকার, সবই আছে ভেতরে
          </h2>
          <p className="text-sm sm:text-base text-text-secondary">
            কোনো জটিল নিয়ম নেই—সাধারণ সদস্য থেকে শুরু করে অ্যাডমিন সবাই সহজেই ব্যবহার করতে পারবেন।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURE_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className="group rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-3.5 shadow-warm-sm hover:border-border-hover transition-all"
              >
                <div className="flex items-center gap-3">
                  <AnimatedFeatureIcon motion={group.motion} tone={group.tone} size="md">
                    <Icon className="h-5 w-5" />
                  </AnimatedFeatureIcon>
                  <h3 className="text-base font-bold text-text-primary leading-snug">
                    {group.title}
                  </h3>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {group.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Extra Everyday Comforts Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="rounded-2xl border border-border bg-surface-muted/50 p-4 flex items-center gap-3">
            <Moon className="h-5 w-5 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <div className="text-xs sm:text-sm">
              <p className="font-bold text-text-primary">হালকা ও ডার্ক থিম</p>
              <p className="text-text-secondary">চোখের আরামের জন্য সুন্দর সবুজ লাইট ও ডার্ক মোড।</p>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-surface-muted/50 p-4 flex items-center gap-3">
            <BookOpen className="h-5 w-5 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <div className="text-xs sm:text-sm">
              <p className="font-bold text-text-primary">সহজ বাংলা ব্যবহার নির্দেশিকা</p>
              <p className="text-text-secondary">অ্যাপের ভেতরেই ছবি ও সহজ কথায় গাইড দেওয়া আছে।</p>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-surface-muted/50 p-4 flex items-center gap-3">
            <RefreshCw className="h-5 w-5 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <div className="text-xs sm:text-sm">
              <p className="font-bold text-text-primary">রিমোট সেটিংস নিয়ন্ত্রণ</p>
              <p className="text-text-secondary">নতুন অ্যাপ আপডেট ছাড়াই নাম, নম্বর বা চাঁদার হার বদলান।</p>
            </div>
          </div>
        </div>
      </section>

      {/* Roles Table */}
      <section className="space-y-5">
        <div className="space-y-1.5">
          <Badge variant="accent">দায়িত্ব ও অনুমতি</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
            কার কী কাজ থাকবে
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ROLES.map((item) => (
            <div
              key={item.role}
              className="rounded-2xl border border-border bg-card p-5 space-y-2 shadow-warm-sm"
            >
              <h3 className="text-base font-bold text-emerald-700 dark:text-emerald-400">
                {item.role}
              </h3>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Buy & Customize Section */}
      <section className="rounded-3xl border border-emerald-500/35 bg-card p-6 sm:p-10 shadow-warm-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <Badge className="bg-brand-orange text-white border-brand-orange">
            <Wrench className="h-3.5 w-3.5 mr-1.5" />
            কাস্টমাইজ ও ক্রয়ের সুযোগ
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary leading-snug">
            আপনার সমিতি বা সংগঠনের জন্য চান?
          </h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            আপনি চাইলে Eco Family সরাসরি কিনে ব্যবহার করতে পারবেন—অথবা আপনার প্রয়োজনমতো যেকোনো ফিচার পরিবর্তন,
            নতুন সুবিধা যোগ বা পুরো ডিজাইন সাজিয়ে নিতে পারবেন।
          </p>
          <ul className="space-y-2 text-sm text-text-secondary">
            {CUSTOMIZATION_ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-3">
          <Button size="lg" variant="primary" asChild className="w-full rounded-xl min-h-[48px] text-sm font-bold">
            <Link href="/get-a-quote?service=eco-family">
              দাম ও কাস্টমাইজেশন জানতে চান
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="w-full rounded-xl bg-card min-h-[48px] text-sm font-semibold">
            <Link href="/contact">সরাসরি মেসেজ করুন</Link>
          </Button>
          <p className="text-xs text-text-muted text-center pt-1">
            সাধারণত ২৪ ঘণ্টার মধ্যেই আমরা উত্তর দিই।
          </p>
        </div>
      </section>
    </div>
  );
}

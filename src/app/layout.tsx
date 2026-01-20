import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "RecruitCo - Recruiting company + ATS-lite platform",
  description:
    "RecruitCo helps employers hire and candidates find great roles with a premium experience.",
  metadataBase: new URL("http://localhost:3000"),
  openGraph: {
    title: "RecruitCo",
    description:
      "Premium recruiting company + ATS-lite platform with modern candidate experience.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={cn("min-h-screen bg-white text-slate-950")}>
        <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
          <div className="container-page flex items-center justify-between py-4">
            <Link href="/" className="text-lg font-semibold">
              RecruitCo
            </Link>
            <nav className="hidden items-center gap-6 text-sm md:flex">
              <Link href="/about">About</Link>
              <Link href="/industries">Industries</Link>
              <Link href="/employers">Employers</Link>
              <Link href="/candidates">Candidates</Link>
              <Link href="/success-stories">Success</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/contact">Contact</Link>
            </nav>
            <div className="flex items-center gap-3">
              <Link
                href="/jobs"
                className="rounded-full border border-slate-200 px-4 py-2 text-sm"
              >
                Find Jobs
              </Link>
              <Link
                href="/employers"
                className="rounded-full bg-slate-900 px-4 py-2 text-sm text-white"
              >
                Hire Talent
              </Link>
              <Link href="/auth/login" className="text-sm text-slate-600">
                Login
              </Link>
            </div>
          </div>
        </header>
        <main className="container-page">{children}</main>
        <footer className="mt-20 border-t border-slate-200 bg-slate-950 text-slate-100">
          <div className="container-page grid gap-10 py-12 md:grid-cols-4">
            <div className="space-y-3">
              <div className="text-lg font-semibold">RecruitCo</div>
              <p className="text-sm text-slate-300">
                Recruiting company + ATS-lite platform delivering a premium
                candidate experience.
              </p>
            </div>
            <div className="space-y-2 text-sm text-slate-300">
              <div className="font-semibold text-slate-100">Platform</div>
              <Link href="/jobs">Job Board</Link>
              <Link href="/candidate">Candidate Portal</Link>
              <Link href="/recruiter">Recruiter ATS</Link>
            </div>
            <div className="space-y-2 text-sm text-slate-300">
              <div className="font-semibold text-slate-100">Company</div>
              <Link href="/about">About</Link>
              <Link href="/success-stories">Success Stories</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div className="space-y-2 text-sm text-slate-300">
              <div className="font-semibold text-slate-100">Legal</div>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/privacy/recruiting">Recruiting Privacy</Link>
              <Link href="/faqs">FAQs</Link>
            </div>
          </div>
          <div className="border-t border-slate-800 py-6 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} RecruitCo. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}

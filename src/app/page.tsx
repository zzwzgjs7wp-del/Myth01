import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="space-y-20">
      <section className="section-pad">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <Badge className="bg-brand-50 text-brand-700">Premium recruiting</Badge>
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Recruiting that feels as polished as your brand.
            </h1>
            <p className="text-lg text-slate-600">
              RecruitCo delivers a Sony-level candidate experience with a fast
              job search, thoughtful apply flow, and ATS-lite tooling for
              recruiters and employers.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/employers">Hire Talent</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/jobs">Find Jobs</Link>
              </Button>
            </div>
            <div className="grid gap-4 text-sm text-slate-500 md:grid-cols-3">
              <div>
                <div className="text-xl font-semibold text-slate-900">60%</div>
                Faster candidate pipeline
              </div>
              <div>
                <div className="text-xl font-semibold text-slate-900">24/7</div>
                Candidate visibility
              </div>
              <div>
                <div className="text-xl font-semibold text-slate-900">4.9</div>
                Candidate satisfaction score
              </div>
            </div>
          </div>
          <Card className="space-y-6 bg-slate-50">
            <div>
              <p className="text-xs uppercase text-slate-500">Candidate journey</p>
              <h2 className="text-2xl font-semibold">Four-step apply flow</h2>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
              <li>1. Profile review with autosave</li>
              <li>2. Role questions and preferences</li>
              <li>3. Resume upload (parsing ready)</li>
              <li>4. Review + submit confirmation email</li>
            </ul>
            <Button asChild>
              <Link href="/candidate">Launch candidate portal</Link>
            </Button>
          </Card>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: "For Candidates",
            body: "Personalized job alerts, saved applications, and transparent pipeline updates."
          },
          {
            title: "For Employers",
            body: "Approve offers, view submitted candidates, and collaborate with recruiters in real time."
          },
          {
            title: "For Recruiters",
            body: "Track stages, send outreach, schedule interviews, and stay ahead with analytics."
          }
        ].map((item) => (
          <Card key={item.title} className="space-y-3">
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-sm text-slate-600">{item.body}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}

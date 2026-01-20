import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  return (
    <section className="section-pad grid gap-8 lg:grid-cols-2 lg:items-start">
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold">Contact RecruitCo</h1>
        <p className="text-slate-600">
          Let us know what you need and our team will follow up within one
          business day.
        </p>
        <div className="text-sm text-slate-500">
          Email: hello@recruitco.example
          <br />
          Phone: (555) 011-9200
        </div>
      </div>
      <Card>
        <form className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Full name</label>
            <Input placeholder="Jane Doe" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Email</label>
            <Input type="email" placeholder="you@example.com" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">How can we help?</label>
            <Textarea placeholder="Tell us about your hiring or job search needs." />
          </div>
          <Button type="button">Send message</Button>
        </form>
      </Card>
    </section>
  );
}

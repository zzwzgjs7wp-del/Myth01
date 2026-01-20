import Link from "next/link";
import { SimplePage } from "@/components/marketing/simple-page";
import { Button } from "@/components/ui/button";

export default function EmployersPage() {
  return (
    <div className="section-pad space-y-10">
      <SimplePage
        title="Employers"
        subtitle="Scale hiring with a dedicated recruiter team, structured pipelines, and employer approvals."
        bullets={[
          "Create job requisitions with clear requirements.",
          "Review candidates and submit feedback in one place.",
          "Approve offers with full compliance visibility."
        ]}
      />
      <div className="flex flex-wrap gap-4">
        <Button asChild>
          <Link href="/contact">Book a demo</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/auth/register">Create employer account</Link>
        </Button>
      </div>
    </div>
  );
}

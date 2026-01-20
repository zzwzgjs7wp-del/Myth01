import Link from "next/link";
import { SimplePage } from "@/components/marketing/simple-page";
import { Button } from "@/components/ui/button";

export default function CandidatesPage() {
  return (
    <div className="section-pad space-y-10">
      <SimplePage
        title="Candidates"
        subtitle="Stay informed from application to offer with transparent updates and a personalized portal."
        bullets={[
          "Apply with a guided, multi-step flow.",
          "Track application status and messages.",
          "Set job alerts tailored to your goals."
        ]}
      />
      <Button asChild>
        <Link href="/jobs">Search open roles</Link>
      </Button>
    </div>
  );
}

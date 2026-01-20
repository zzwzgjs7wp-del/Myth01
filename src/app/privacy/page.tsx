import { Card } from "@/components/ui/card";

export default function PrivacyPage() {
  return (
    <section className="section-pad space-y-6">
      <h1 className="text-3xl font-semibold">Privacy Policy</h1>
      <Card className="space-y-4 text-sm text-slate-600">
        <p>
          RecruitCo collects and processes data to deliver recruiting services,
          manage applications, and provide analytics. We minimize data
          collection and retain information only as long as necessary.
        </p>
        <p>
          You can request an export or deletion of your data from your candidate
          portal or by contacting privacy@recruitco.example.
        </p>
        <p>
          We never sell personal data. We may share data with employers you
          apply to and service providers who support platform operations.
        </p>
      </Card>
    </section>
  );
}

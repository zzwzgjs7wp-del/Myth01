import { Card } from "@/components/ui/card";

export default function RecruitingPrivacyPage() {
  return (
    <section className="section-pad space-y-6">
      <h1 className="text-3xl font-semibold">Recruiting Privacy Disclosure</h1>
      <Card className="space-y-4 text-sm text-slate-600">
        <p>
          RecruitCo collects application data, resume files, and interview notes
          to evaluate candidacies. This data is shared with the employers you
          apply to and the recruiters supporting those roles.
        </p>
        <p>
          You may opt into or out of marketing communications and job alerts at
          any time within your candidate profile.
        </p>
        <p>
          We process optional EEO self-identification data only for reporting
          purposes and store consent records when submitted.
        </p>
      </Card>
    </section>
  );
}

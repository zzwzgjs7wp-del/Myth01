import { Card } from "@/components/ui/card";

const faqs = [
  {
    q: "How does RecruitCo support candidates?",
    a: "Candidates get a guided apply flow, transparent status updates, and job alerts."
  },
  {
    q: "Can employers approve offers?",
    a: "Yes. Employers can approve offers and provide feedback within their portal."
  },
  {
    q: "Is the platform compliant?",
    a: "We support consent tracking, privacy disclosures, and data export/delete requests."
  }
];

export default function FAQsPage() {
  return (
    <section className="section-pad space-y-6">
      <h1 className="text-3xl font-semibold">FAQs</h1>
      <div className="grid gap-4">
        {faqs.map((item) => (
          <Card key={item.q} className="space-y-2">
            <h2 className="text-lg font-semibold">{item.q}</h2>
            <p className="text-sm text-slate-600">{item.a}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

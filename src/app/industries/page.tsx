import { SimplePage } from "@/components/marketing/simple-page";

export default function IndustriesPage() {
  return (
    <SimplePage
      title="Industries"
      subtitle="RecruitCo supports high-growth teams across technology, healthcare, finance, and consumer brands."
      bullets={[
        "Technology & SaaS",
        "Healthcare & Life Sciences",
        "Finance & FinTech",
        "Consumer & Retail",
        "Operations & Supply Chain"
      ]}
    />
  );
}

import { SimplePage } from "@/components/marketing/simple-page";

export default function AboutPage() {
  return (
    <SimplePage
      title="About RecruitCo"
      subtitle="We blend a full-service recruiting team with a modern ATS-lite platform to deliver premium candidate experiences."
      bullets={[
        "Dedicated recruiting pods for every industry.",
        "Fast feedback loops for candidates and hiring managers.",
        "Transparent analytics across pipeline stages."
      ]}
    />
  );
}

import { Card } from "@/components/ui/card";

type SimplePageProps = {
  title: string;
  subtitle: string;
  bullets: string[];
};

export function SimplePage({ title, subtitle, bullets }: SimplePageProps) {
  return (
    <section className="section-pad space-y-8">
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold">{title}</h1>
        <p className="max-w-2xl text-slate-600">{subtitle}</p>
      </div>
      <Card className="space-y-4">
        <h2 className="text-xl font-semibold">What we deliver</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
          {bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>
    </section>
  );
}

import { Card } from "@/components/ui/card";

const stories = [
  {
    company: "Nova Health",
    result: "Reduced time-to-hire by 35% while improving candidate NPS."
  },
  {
    company: "Brightline Logistics",
    result: "Scaled from 3 to 18 hires per quarter with a streamlined pipeline."
  },
  {
    company: "Signal Grove",
    result: "Improved offer acceptance rates with transparent updates."
  }
];

export default function SuccessStoriesPage() {
  return (
    <section className="section-pad space-y-8">
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold">Success Stories</h1>
        <p className="max-w-2xl text-slate-600">
          Real results from teams who upgraded their recruiting experience.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {stories.map((story) => (
          <Card key={story.company} className="space-y-3">
            <h2 className="text-lg font-semibold">{story.company}</h2>
            <p className="text-sm text-slate-600">{story.result}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

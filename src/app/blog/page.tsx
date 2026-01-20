import Link from "next/link";
import { Card } from "@/components/ui/card";

const posts = [
  {
    title: "Designing a premium candidate experience",
    slug: "premium-candidate-experience",
    excerpt: "How to bring clarity and empathy into every step of the funnel."
  },
  {
    title: "Recruiter workflows that scale",
    slug: "recruiter-workflows",
    excerpt: "What high-performing teams do to keep pipelines moving."
  },
  {
    title: "Hiring analytics that matter",
    slug: "hiring-analytics",
    excerpt: "Track the metrics that align with quality of hire."
  }
];

export default function BlogPage() {
  return (
    <section className="section-pad space-y-6">
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold">Blog</h1>
        <p className="text-slate-600">
          Insights on recruiting, operations, and candidate experience.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {posts.map((post) => (
          <Card key={post.slug} className="space-y-2">
            <h2 className="text-lg font-semibold">{post.title}</h2>
            <p className="text-sm text-slate-600">{post.excerpt}</p>
            <Link href="/contact" className="text-sm text-brand-600">
              Read more →
            </Link>
          </Card>
        ))}
      </div>
    </section>
  );
}

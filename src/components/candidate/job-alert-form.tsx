"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const schema = z.object({
  keyword: z.string().optional(),
  location: z.string().optional(),
  workMode: z.string().optional(),
  jobType: z.string().optional(),
  industry: z.string().optional(),
  minSalary: z.string().optional()
});

type FormValues = z.infer<typeof schema>;

export default function JobAlertForm() {
  const [message, setMessage] = useState<string | null>(null);
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      keyword: "",
      location: "",
      workMode: "",
      jobType: "",
      industry: "",
      minSalary: ""
    }
  });

  const onSubmit = async (values: FormValues) => {
    setMessage(null);
    const res = await fetch("/api/alerts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...values,
        minSalary: values.minSalary ? Number(values.minSalary) : undefined
      })
    });

    if (res.ok) {
      setMessage("Alert created. We'll email you when roles match.");
      form.reset();
    } else {
      setMessage("Unable to create alert.");
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="keyword">Keyword</Label>
          <Input id="keyword" {...form.register("keyword")} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <Input id="location" {...form.register("location")} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="workMode">Work mode</Label>
          <Select id="workMode" {...form.register("workMode")}>
            <option value="">Any</option>
            <option value="REMOTE">Remote</option>
            <option value="HYBRID">Hybrid</option>
            <option value="ONSITE">On-site</option>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="jobType">Job type</Label>
          <Select id="jobType" {...form.register("jobType")}>
            <option value="">Any</option>
            <option value="FULL_TIME">Full-time</option>
            <option value="PART_TIME">Part-time</option>
            <option value="CONTRACT">Contract</option>
            <option value="TEMP">Temp</option>
            <option value="INTERN">Intern</option>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="industry">Industry</Label>
          <Input id="industry" {...form.register("industry")} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="minSalary">Min salary</Label>
          <Input id="minSalary" {...form.register("minSalary")} />
        </div>
      </div>
      <Button type="submit">Create alert</Button>
      {message ? <p className="text-sm text-slate-600">{message}</p> : null}
    </form>
  );
}

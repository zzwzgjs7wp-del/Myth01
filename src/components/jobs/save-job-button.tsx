"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

type Props = {
  jobId: string;
};

export function SaveJobButton({ jobId }: Props) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem("savedJobs") ?? "[]") as string[];
    setSaved(existing.includes(jobId));
  }, [jobId]);

  const toggle = () => {
    const existing = JSON.parse(localStorage.getItem("savedJobs") ?? "[]") as string[];
    const next = existing.includes(jobId)
      ? existing.filter((id) => id !== jobId)
      : [...existing, jobId];
    localStorage.setItem("savedJobs", JSON.stringify(next));
    setSaved(next.includes(jobId));
  };

  return (
    <Button variant="outline" type="button" onClick={toggle}>
      {saved ? "Saved" : "Save job"}
    </Button>
  );
}

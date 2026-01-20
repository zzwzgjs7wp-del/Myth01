"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ResumeUpload() {
  const [message, setMessage] = useState<string | null>(null);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    const formData = new FormData(event.currentTarget);
    const res = await fetch("/api/upload/resume", {
      method: "POST",
      body: formData
    });
    if (res.ok) {
      setMessage("Resume uploaded.");
      event.currentTarget.reset();
    } else {
      const body = await res.json().catch(() => ({}));
      setMessage(body.error ?? "Upload failed.");
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <Input type="file" name="file" accept=".pdf,.doc,.docx" required />
      <Button type="submit">Upload resume</Button>
      {message ? <p className="text-sm text-slate-600">{message}</p> : null}
    </form>
  );
}

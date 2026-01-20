"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function DeleteDataButton() {
  const [status, setStatus] = useState<string | null>(null);

  const onDelete = async () => {
    if (!confirm("This will permanently delete your account. Continue?")) return;
    const res = await fetch("/api/candidate/delete", { method: "POST" });
    if (res.ok) {
      setStatus("Your data was deleted. Please close this page.");
    } else {
      setStatus("Unable to delete data. Contact support.");
    }
  };

  return (
    <div className="space-y-2">
      <Button type="button" variant="outline" onClick={onDelete}>
        Delete my data
      </Button>
      {status ? <p className="text-sm text-slate-600">{status}</p> : null}
    </div>
  );
}

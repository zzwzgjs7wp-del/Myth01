"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const schema = z.object({
  fullName: z.string().min(1),
  phone: z.string().optional(),
  coverLetter: z.string().optional(),
  portfolio: z.string().optional(),
  question1: z.string().min(1),
  question2: z.string().min(1),
  referralCode: z.string().optional()
});

type FormValues = z.infer<typeof schema>;

type Props = {
  jobId: string;
  jobTitle: string;
};

const steps = ["Profile", "Questions", "Resume", "Review"];

export default function ApplyFlow({ jobId, jobTitle }: Props) {
  const [step, setStep] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      phone: "",
      coverLetter: "",
      portfolio: "",
      question1: "",
      question2: "",
      referralCode: ""
    }
  });

  const storageKey = useMemo(() => `apply:${jobId}`, [jobId]);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      form.reset(JSON.parse(saved));
    }
  }, [form, storageKey]);

  useEffect(() => {
    const sub = form.watch((values) => {
      localStorage.setItem(storageKey, JSON.stringify(values));
    });
    return () => sub.unsubscribe();
  }, [form, storageKey]);

  const stepFields: Record<number, (keyof FormValues)[]> = {
    0: ["fullName", "phone", "portfolio"],
    1: ["question1", "question2", "referralCode"],
    2: ["coverLetter"],
    3: []
  };

  const next = async () => {
    const fields = stepFields[step] ?? [];
    const valid = fields.length ? await form.trigger(fields) : true;
    if (valid) setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submitApplication = async () => {
    setMessage(null);
    const values = form.getValues();

    if (resumeFile) {
      const uploadData = new FormData();
      uploadData.append("file", resumeFile);
      await fetch("/api/upload/resume", { method: "POST", body: uploadData });
    }

    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jobId,
        coverLetter: values.coverLetter,
        referralCode: values.referralCode,
        answersJson: {
          question1: values.question1,
          question2: values.question2,
          portfolio: values.portfolio,
          phone: values.phone
        }
      })
    });

    if (res.ok) {
      setMessage("Application submitted. Check your email for confirmation.");
      localStorage.removeItem(storageKey);
    } else {
      setMessage("Submission failed. Please try again.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Apply for {jobTitle}</h1>
        <p className="text-sm text-slate-600">
          Step {step + 1} of {steps.length}
        </p>
      </div>
      <div className="flex gap-2 text-xs text-slate-500">
        {steps.map((label, index) => (
          <span
            key={label}
            className={`rounded-full px-3 py-1 ${
              index === step ? "bg-slate-900 text-white" : "bg-slate-100"
            }`}
          >
            {label}
          </span>
        ))}
      </div>

      {step === 0 && (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full name</Label>
            <Input id="fullName" {...form.register("fullName")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" {...form.register("phone")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="portfolio">Portfolio or LinkedIn</Label>
            <Input id="portfolio" {...form.register("portfolio")} />
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="question1">Why are you excited about this role?</Label>
            <Textarea id="question1" {...form.register("question1")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="question2">What is your greatest strength?</Label>
            <Textarea id="question2" {...form.register("question2")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="referralCode">Referral code (optional)</Label>
            <Input id="referralCode" {...form.register("referralCode")} />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="coverLetter">Cover letter (optional)</Label>
            <Textarea id="coverLetter" {...form.register("coverLetter")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="resume">Resume upload</Label>
            <Input
              id="resume"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(event) => setResumeFile(event.target.files?.[0] ?? null)}
            />
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-3 text-sm text-slate-600">
          <p>Review your responses before submitting.</p>
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="font-medium text-slate-900">
              {form.getValues("fullName")}
            </div>
            <div>{form.getValues("phone")}</div>
            <div>{form.getValues("portfolio")}</div>
            <div className="mt-3">{form.getValues("coverLetter")}</div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        {step > 0 && (
          <Button variant="outline" type="button" onClick={back}>
            Back
          </Button>
        )}
        {step < steps.length - 1 ? (
          <Button type="button" onClick={next}>
            Continue
          </Button>
        ) : (
          <Button type="button" onClick={submitApplication}>
            Submit application
          </Button>
        )}
      </div>
      {message ? <p className="text-sm text-slate-600">{message}</p> : null}
    </div>
  );
}

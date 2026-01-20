import { z } from "zod";
import { JobType, WorkMode } from "@prisma/client";

export const jobSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3).optional(),
  location: z.string().optional(),
  workMode: z.nativeEnum(WorkMode),
  jobType: z.nativeEnum(JobType),
  industry: z.string().optional(),
  experience: z.string().optional(),
  salaryMin: z.number().int().min(0).optional(),
  salaryMax: z.number().int().min(0).optional(),
  description: z.string().min(20),
  isActive: z.boolean().optional()
});

export const applySchema = z.object({
  jobId: z.string().min(1),
  coverLetter: z.string().optional(),
  answersJson: z.record(z.any()).optional(),
  referralCode: z.string().optional()
});

export const profileSchema = z.object({
  phone: z.string().optional(),
  location: z.string().optional(),
  headline: z.string().optional(),
  summary: z.string().optional(),
  skills: z.string().optional(),
  tags: z.string().optional(),
  workHistory: z.string().optional(),
  linkedinUrl: z.string().url().optional().or(z.literal("")),
  portfolioUrl: z.string().url().optional().or(z.literal("")),
  salaryMin: z.coerce.number().int().min(0).optional(),
  salaryMax: z.coerce.number().int().min(0).optional(),
  workAuth: z.string().optional(),
  eeoGender: z.string().optional(),
  eeoRace: z.string().optional(),
  eeoVeteran: z.string().optional(),
  eeoDisability: z.string().optional(),
  consentRecruit: z.boolean().optional(),
  consentEmail: z.boolean().optional()
});

export const jobAlertSchema = z.object({
  keyword: z.string().optional(),
  location: z.string().optional(),
  workMode: z.nativeEnum(WorkMode).optional(),
  jobType: z.nativeEnum(JobType).optional(),
  industry: z.string().optional(),
  minSalary: z.coerce.number().int().min(0).optional()
});

export const stageSchema = z.object({
  applicationId: z.string().min(1),
  stage: z.enum([
    "APPLIED",
    "SCREEN",
    "RECRUITER_INTERVIEW",
    "CLIENT_INTERVIEW",
    "OFFER",
    "HIRED",
    "REJECTED",
    "WITHDRAWN"
  ])
});

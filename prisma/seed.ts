import { prisma } from "../src/lib/prisma";
import bcrypt from "bcryptjs";
import { slugify } from "../src/lib/slug";

async function main() {
  const adminPass = await bcrypt.hash("Admin12345!", 10);
  const recruiterPass = await bcrypt.hash("Recruiter12345!", 10);
  const employerPass = await bcrypt.hash("Employer12345!", 10);
  const candidatePass = await bcrypt.hash("Candidate12345!", 10);

  await prisma.user.upsert({
    where: { email: "admin@demo.com" },
    update: {},
    create: {
      email: "admin@demo.com",
      passwordHash: adminPass,
      role: "ADMIN",
      name: "Admin Demo"
    }
  });

  await prisma.user.upsert({
    where: { email: "recruiter@demo.com" },
    update: {},
    create: {
      email: "recruiter@demo.com",
      passwordHash: recruiterPass,
      role: "RECRUITER",
      name: "Recruiter Demo",
      recruiterProfile: { create: {} }
    }
  });

  const employerUser = await prisma.user.upsert({
    where: { email: "employer@demo.com" },
    update: {},
    create: {
      email: "employer@demo.com",
      passwordHash: employerPass,
      role: "EMPLOYER",
      name: "Employer Demo",
      employerProfile: { create: {} }
    }
  });

  const candidateUser = await prisma.user.upsert({
    where: { email: "candidate@demo.com" },
    update: {},
    create: {
      email: "candidate@demo.com",
      passwordHash: candidatePass,
      role: "CANDIDATE",
      name: "Candidate Demo",
      candidateProfile: {
        create: {
          location: "Remote",
          headline: "Customer Success Specialist",
          summary: "Experienced in customer onboarding and retention."
        }
      }
    }
  });

  const company = await prisma.company.upsert({
    where: { id: "demo-company" },
    update: {},
    create: {
      id: "demo-company",
      name: "Demo Co",
      industry: "Technology",
      website: "https://example.com"
    }
  });

  await prisma.employerProfile.updateMany({
    where: { userId: employerUser.id },
    data: { companyId: company.id }
  });

  const jobTitle = "Software Engineer II";
  const job = await prisma.job.upsert({
    where: { slug: "software-engineer-ii-demo-co" },
    update: {},
    create: {
      companyId: company.id,
      title: jobTitle,
      slug: slugify(`${jobTitle} demo co`),
      location: "Chicago, IL",
      workMode: "HYBRID",
      jobType: "FULL_TIME",
      salaryMin: 120000,
      salaryMax: 160000,
      description: "Build modern web apps. React/Next.js. Great team. Apply now."
    }
  });

  const candidateProfile = await prisma.candidateProfile.findUnique({
    where: { userId: candidateUser.id }
  });

  if (candidateProfile) {
    await prisma.application.upsert({
      where: { id: "demo-application" },
      update: {},
      create: {
        id: "demo-application",
        jobId: job.id,
        candidateId: candidateProfile.id,
        stage: "SCREEN",
        coverLetter: "Excited to join the team.",
        answersJson: { question1: "I love product", question2: "Collaboration" }
      }
    });
  }

  console.log("Seeded demo accounts + job + application.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

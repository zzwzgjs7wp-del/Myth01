import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import ResumeUpload from "@/components/candidate/resume-upload";
import DeleteDataButton from "@/components/candidate/delete-data-button";
import { updateCandidateProfileAction } from "@/actions/candidate";

export default async function CandidateProfilePage() {
  const session = await auth();
  const profile = session?.user?.id
    ? await prisma.candidateProfile.findUnique({
        where: { userId: session.user.id },
        include: { resumes: true }
      })
    : null;

  return (
    <div className="section-pad space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Candidate Profile</h1>
        <p className="text-sm text-slate-600">
          Update your profile, privacy preferences, and resume.
        </p>
      </div>

      <form action={updateCandidateProfileAction} className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <h2 className="text-lg font-semibold">Personal details</h2>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" name="phone" defaultValue={profile?.phone ?? ""} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input id="location" name="location" defaultValue={profile?.location ?? ""} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="headline">Headline</Label>
            <Input id="headline" name="headline" defaultValue={profile?.headline ?? ""} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="skills">Skills (comma separated)</Label>
            <Input
              id="skills"
              name="skills"
              defaultValue={profile?.skills?.join(", ") ?? ""}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="summary">Summary</Label>
            <Textarea id="summary" name="summary" defaultValue={profile?.summary ?? ""} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="workHistory">Work history</Label>
            <Textarea
              id="workHistory"
              name="workHistory"
              defaultValue={(profile?.workHistory as { narrative?: string })?.narrative ?? ""}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="linkedinUrl">LinkedIn</Label>
            <Input
              id="linkedinUrl"
              name="linkedinUrl"
              defaultValue={profile?.linkedinUrl ?? ""}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="portfolioUrl">Portfolio</Label>
            <Input
              id="portfolioUrl"
              name="portfolioUrl"
              defaultValue={profile?.portfolioUrl ?? ""}
            />
          </div>
        </Card>

        <Card className="space-y-4">
          <h2 className="text-lg font-semibold">Preferences + compliance</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="salaryMin">Salary min</Label>
              <Input id="salaryMin" name="salaryMin" defaultValue={profile?.salaryMin ?? ""} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="salaryMax">Salary max</Label>
              <Input id="salaryMax" name="salaryMax" defaultValue={profile?.salaryMax ?? ""} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="tags">Recruiter tags (comma separated)</Label>
            <Input id="tags" name="tags" defaultValue={profile?.tags?.join(", ") ?? ""} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="workAuth">Work authorization</Label>
            <Input id="workAuth" name="workAuth" defaultValue={profile?.workAuth ?? ""} />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="eeoGender">EEO Gender (optional)</Label>
              <Input id="eeoGender" name="eeoGender" defaultValue={profile?.eeoGender ?? ""} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="eeoRace">EEO Race (optional)</Label>
              <Input id="eeoRace" name="eeoRace" defaultValue={profile?.eeoRace ?? ""} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="eeoVeteran">EEO Veteran (optional)</Label>
              <Input
                id="eeoVeteran"
                name="eeoVeteran"
                defaultValue={profile?.eeoVeteran ?? ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="eeoDisability">EEO Disability (optional)</Label>
              <Input
                id="eeoDisability"
                name="eeoDisability"
                defaultValue={profile?.eeoDisability ?? ""}
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <input
              id="consentRecruit"
              name="consentRecruit"
              type="checkbox"
              defaultChecked={profile?.consentRecruit ?? true}
            />
            <Label htmlFor="consentRecruit">I consent to recruiting outreach.</Label>
          </div>
          <div className="flex items-center gap-3">
            <input
              id="consentEmail"
              name="consentEmail"
              type="checkbox"
              defaultChecked={profile?.consentEmail ?? true}
            />
            <Label htmlFor="consentEmail">I consent to email updates.</Label>
          </div>
          <Button type="submit">Save profile</Button>
        </Card>
      </form>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <h2 className="text-lg font-semibold">Resumes</h2>
          <ResumeUpload />
          <ul className="text-sm text-slate-600">
            {profile?.resumes.map((resume) => (
              <li key={resume.id}>
                {resume.fileName} · {(resume.sizeBytes / 1024).toFixed(0)} KB
              </li>
            ))}
            {!profile?.resumes.length && <li>No resumes uploaded yet.</li>}
          </ul>
        </Card>
        <Card className="space-y-4">
          <h2 className="text-lg font-semibold">Privacy actions</h2>
          <a
            href="/api/candidate/export"
            className="text-sm text-brand-600 underline"
          >
            Export my data (JSON)
          </a>
          <DeleteDataButton />
        </Card>
      </div>
    </div>
  );
}

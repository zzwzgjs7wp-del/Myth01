import { createJobAction } from "@/actions/jobs";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export default function RecruiterCreateJobPage() {
  return (
    <div className="section-pad">
      <Card className="space-y-4">
        <h1 className="text-2xl font-semibold">Create job</h1>
        <form action={createJobAction} className="grid gap-4 md:grid-cols-2">
          <Input name="title" placeholder="Job title" required />
          <Input name="slug" placeholder="Slug (optional)" />
          <Input name="location" placeholder="Location" />
          <Select name="workMode" defaultValue="HYBRID">
            <option value="REMOTE">Remote</option>
            <option value="HYBRID">Hybrid</option>
            <option value="ONSITE">On-site</option>
          </Select>
          <Select name="jobType" defaultValue="FULL_TIME">
            <option value="FULL_TIME">Full-time</option>
            <option value="PART_TIME">Part-time</option>
            <option value="CONTRACT">Contract</option>
            <option value="TEMP">Temp</option>
            <option value="INTERN">Intern</option>
          </Select>
          <Input name="industry" placeholder="Industry" />
          <Input name="experience" placeholder="Experience" />
          <Input name="salaryMin" placeholder="Salary min" />
          <Input name="salaryMax" placeholder="Salary max" />
          <Textarea
            name="description"
            placeholder="Job description"
            className="md:col-span-2"
            required
          />
          <Button type="submit">Create job</Button>
        </form>
      </Card>
    </div>
  );
}

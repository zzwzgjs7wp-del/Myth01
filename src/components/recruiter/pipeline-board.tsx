"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { ApplicationStage } from "@prisma/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";

type Application = {
  id: string;
  stage: ApplicationStage;
  candidateName: string;
  candidateEmail: string;
};

const stages: ApplicationStage[] = [
  "APPLIED",
  "SCREEN",
  "RECRUITER_INTERVIEW",
  "CLIENT_INTERVIEW",
  "OFFER",
  "HIRED",
  "REJECTED"
];

export default function PipelineBoard({
  applications,
  jobTitle
}: {
  applications: Application[];
  jobTitle: string;
}) {
  const [items, setItems] = useState(applications);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [tasks, setTasks] = useState<Record<string, string>>({});

  const moveStage = async (applicationId: string, stage: ApplicationStage) => {
    const res = await fetch("/api/applications/stage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ applicationId, stage })
    });
    if (res.ok) {
      setItems((prev) =>
        prev.map((item) => (item.id === applicationId ? { ...item, stage } : item))
      );
    }
  };

  return (
    <div className="grid gap-4 overflow-x-auto md:grid-cols-3 lg:grid-cols-4">
      {stages.map((stage) => (
        <div key={stage} className="min-w-[220px] space-y-3">
          <h3 className="text-sm font-semibold">{stage.replace(/_/g, " ")}</h3>
          {items
            .filter((item) => item.stage === stage)
            .map((item) => (
              <Card key={item.id} className="space-y-3">
                <div>
                  <div className="font-medium">{item.candidateName}</div>
                  <div className="text-xs text-slate-500">{item.candidateEmail}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {stage !== "APPLIED" && stage !== "REJECTED" && (
                    <Button
                      variant="ghost"
                      type="button"
                      onClick={() =>
                        moveStage(
                          item.id,
                          stages[Math.max(0, stages.indexOf(stage) - 1)]
                        )
                      }
                    >
                      Back
                    </Button>
                  )}
                  {stage !== "HIRED" && stage !== "REJECTED" && (
                    <Button
                      variant="outline"
                      type="button"
                      onClick={() =>
                        moveStage(
                          item.id,
                          stages[Math.min(stages.length - 1, stages.indexOf(stage) + 1)]
                        )
                      }
                    >
                      Next
                    </Button>
                  )}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" type="button">
                        Schedule
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Schedule interview</DialogTitle>
                        <DialogDescription>
                          Calendar integration-ready. Send details via email.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-3 text-sm text-slate-600">
                        <p>
                          Add interview details in your calendar tool and send
                          the invite using the outreach email templates.
                        </p>
                        <Button
                          variant="outline"
                          type="button"
                          onClick={() =>
                            fetch("/api/email", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                to: item.candidateEmail,
                                template: "interview",
                                data: {
                                  name: item.candidateName,
                                  jobTitle
                                }
                              })
                            })
                          }
                        >
                          Send invite email
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" type="button">
                        Add note
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add recruiter note</DialogTitle>
                        <DialogDescription>Notes are visible to recruiters.</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-3">
                        <Textarea
                          value={notes[item.id] ?? ""}
                          onChange={(event) =>
                            setNotes((prev) => ({
                              ...prev,
                              [item.id]: event.target.value
                            }))
                          }
                        />
                        <Button
                          type="button"
                          onClick={() =>
                            fetch("/api/notes", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                applicationId: item.id,
                                body: notes[item.id] ?? ""
                              })
                            })
                          }
                        >
                          Save note
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" type="button">
                        Add task
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Create task</DialogTitle>
                        <DialogDescription>
                          Log tasks to keep outreach organized.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-3">
                        <Input
                          placeholder="Task description"
                          value={tasks[item.id] ?? ""}
                          onChange={(event) =>
                            setTasks((prev) => ({
                              ...prev,
                              [item.id]: event.target.value
                            }))
                          }
                        />
                        <Button
                          type="button"
                          onClick={() =>
                            fetch("/api/activities", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                applicationId: item.id,
                                type: "TASK",
                                meta: { body: tasks[item.id] ?? "" }
                              })
                            })
                          }
                        >
                          Save task
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </Card>
            ))}
        </div>
      ))}
    </div>
  );
}

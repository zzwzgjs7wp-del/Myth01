import path from "path";
import { promises as fs } from "fs";

const uploadDir =
  process.env.UPLOAD_DIR ?? (process.env.VERCEL ? "/tmp/uploads" : "./uploads");

export const allowedResumeTypes = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
];

export const maxResumeBytes = 5 * 1024 * 1024;

export async function ensureUploadDir() {
  await fs.mkdir(uploadDir, { recursive: true });
}

export async function saveUpload(file: File) {
  await ensureUploadDir();
  const buffer = Buffer.from(await file.arrayBuffer());
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const fileName = `${Date.now()}-${safeName}`;
  const storagePath = path.join(uploadDir, fileName);
  await fs.writeFile(storagePath, buffer);
  return { fileName, storagePath };
}

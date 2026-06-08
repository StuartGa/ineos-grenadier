import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { LeadSubmission } from "@/types";
import type { ILeadRepository } from "@/services/lead-repository";

export class FileLeadRepository implements ILeadRepository {
  constructor(private readonly filePath: string) {}

  async save(lead: LeadSubmission): Promise<void> {
    const directory = path.dirname(this.filePath);
    await mkdir(directory, { recursive: true });
    await appendFile(this.filePath, `${JSON.stringify(lead)}\n`, "utf8");
  }
}

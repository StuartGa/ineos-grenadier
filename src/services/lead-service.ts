import type { LeadSubmission } from "@/types";
import {
  ConsoleLeadRepository,
  type ILeadRepository,
} from "@/services/lead-repository";
import { FileLeadRepository } from "@/services/file-lead-repository";

function createLeadRepository(): ILeadRepository {
  if (process.env.LEADS_FILE_PATH) {
    return new FileLeadRepository(process.env.LEADS_FILE_PATH);
  }

  return new ConsoleLeadRepository();
}

export class LeadService {
  constructor(private readonly repository: ILeadRepository) {}

  async submit(lead: LeadSubmission): Promise<void> {
    await this.repository.save(lead);
  }
}

export const leadService = new LeadService(createLeadRepository());

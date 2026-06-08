import type { LeadSubmission } from "@/types";

export interface ILeadRepository {
  save(lead: LeadSubmission): Promise<void>;
}

export class ConsoleLeadRepository implements ILeadRepository {
  async save(lead: LeadSubmission): Promise<void> {
    console.info("[LeadRepository]", JSON.stringify(lead, null, 2));
  }
}

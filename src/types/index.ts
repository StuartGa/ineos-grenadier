export type LeadType = "quote" | "leasing";

export type QuoteFormData = {
  fullName: string;
  company?: string;
  email: string;
  phone: string;
  model: string;
};

export type LeasingFormData = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  companySize: string;
};

export type LeadSubmission = {
  type: LeadType;
  payload: QuoteFormData | LeasingFormData;
  submittedAt: string;
};

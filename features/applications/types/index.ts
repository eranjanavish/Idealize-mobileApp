import { ApplicationStatus } from '../../../components/StatusChip';

// ─── Dynamic Form Field Definitions ──────────────────────────────────────
export type FieldType = 'text' | 'email' | 'phone' | 'textarea' | 'dropdown' | 'date' | 'radio' | 'document';

export interface DropdownOption {
  label: string;
  value: string;
}

export interface FormField {
  name: string;            // key in form values
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
  options?: DropdownOption[];   // for dropdown / radio
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp;
    patternMessage?: string;
  };
}

export interface ServiceFormSchema {
  serviceId: string;
  title: string;
  steps: FormStep[];
}

export interface FormStep {
  title: string;
  fields: FormField[];
}

// ─── Application Submission ───────────────────────────────────────────────
export interface ApplicationSubmission {
  serviceId: string;
  serviceName: string;
  formData: Record<string, string>;
}

export interface Application {
  id: string;
  serviceId: string;
  serviceName: string;
  submittedDate: string;
  status: ApplicationStatus;
  referenceNumber: string;
  formData: Record<string, string>;
  timeline: ApplicationTimelineEvent[];
}

export interface ApplicationTimelineEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  completed: boolean;
}

export type ServiceCategory =
  | 'All'
  | 'Certificates'
  | 'Passport'
  | 'Land'
  | 'Vehicle'
  | 'Police'
  | 'Permits'
  | 'Complaints';

export interface RequiredDocument {
  name: string;
  description?: string;
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  category: ServiceCategory;
  eligibility: string;
  requiredDocuments: RequiredDocument[];
  processingTime: string;
  governmentFee: string;
  iconName: string; // maps to a lucide icon name
}

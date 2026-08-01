import { Service } from '../types';

export const ALL_SERVICES: Service[] = [
  {
    id: 'birth-certificate',
    title: 'Birth Certificate (Copy)',
    shortDescription: 'Obtain a certified copy of a birth certificate',
    description:
      'Citizens can apply online to receive a certified copy of a birth certificate issued by the Registrar General\'s Department. The certificate is used for school enrolment, passport applications, and other legal purposes.',
    category: 'Certificates',
    eligibility: 'Any Sri Lankan citizen who is the registered individual, a parent, guardian, or legal representative.',
    requiredDocuments: [
      { name: 'NIC / Passport', description: 'Applicant\'s valid national identity card or passport' },
      { name: 'Original Birth Certificate Number', description: 'If available, to speed up search' },
      { name: 'Proof of Relationship', description: 'Required if applying on behalf of another person' },
    ],
    processingTime: '5–10 working days',
    governmentFee: 'LKR 200 per copy',
    iconName: 'FileText',
  },
  {
    id: 'death-certificate',
    title: 'Death Certificate (Copy)',
    shortDescription: 'Obtain a certified copy of a death certificate',
    description:
      'Apply for a certified copy of a death certificate issued by the Registrar General\'s Department, required for inheritance claims, insurance, and legal proceedings.',
    category: 'Certificates',
    eligibility: 'Immediate family members or legal representatives of the deceased.',
    requiredDocuments: [
      { name: 'NIC of Applicant', description: 'Applicant\'s valid national identity card' },
      { name: 'Proof of Relationship to Deceased', description: 'Marriage certificate, birth certificate, etc.' },
    ],
    processingTime: '5–7 working days',
    governmentFee: 'LKR 200 per copy',
    iconName: 'FileText',
  },
  {
    id: 'marriage-certificate',
    title: 'Marriage Certificate (Copy)',
    shortDescription: 'Obtain a certified copy of a marriage certificate',
    description:
      'Citizens can request a certified copy of their marriage certificate, often required for legal, financial, or visa applications.',
    category: 'Certificates',
    eligibility: 'Either registered spouse or their legal representative.',
    requiredDocuments: [
      { name: 'NIC of Applicant', description: 'Applicant\'s valid national identity card' },
      { name: 'Date and Place of Marriage', description: 'To assist in record search' },
    ],
    processingTime: '5–7 working days',
    governmentFee: 'LKR 200 per copy',
    iconName: 'Heart',
  },
  {
    id: 'passport-new',
    title: 'New Passport Application',
    shortDescription: 'Apply for a new Sri Lankan passport',
    description:
      'Sri Lankan citizens can apply online for a new machine-readable biometric passport issued by the Department of Immigration and Emigration.',
    category: 'Passport',
    eligibility: 'All Sri Lankan citizens who do not currently hold a valid passport.',
    requiredDocuments: [
      { name: 'Original Birth Certificate', description: 'Certified copy from the Registrar General' },
      { name: 'NIC', description: 'National Identity Card (original + photocopy)' },
      { name: 'Two Passport Photos', description: 'White background, 35×45mm' },
      { name: 'GS Certificate', description: 'Certificate from the Grama Niladhari officer' },
    ],
    processingTime: '10–14 working days (Normal) / 3 days (Urgent)',
    governmentFee: 'LKR 3,500 (Normal) / LKR 15,000 (Urgent)',
    iconName: 'Globe',
  },
  {
    id: 'passport-renewal',
    title: 'Passport Renewal',
    shortDescription: 'Renew an expired or expiring Sri Lankan passport',
    description:
      'Renew your existing Sri Lankan machine-readable passport before or after its expiry date through the Department of Immigration and Emigration.',
    category: 'Passport',
    eligibility: 'Sri Lankan citizens holding an expired or expiring passport.',
    requiredDocuments: [
      { name: 'Existing Passport (Original)', description: 'Current or expired passport for records' },
      { name: 'NIC', description: 'National Identity Card (original + photocopy)' },
      { name: 'Two Passport Photos', description: 'White background, 35×45mm' },
    ],
    processingTime: '10–14 working days (Normal) / 3 days (Urgent)',
    governmentFee: 'LKR 3,500 (Normal) / LKR 15,000 (Urgent)',
    iconName: 'Globe',
  },
  {
    id: 'vehicle-revenue-licence',
    title: 'Vehicle Revenue Licence',
    shortDescription: 'Renew your vehicle revenue licence online',
    description:
      'Renew your annual vehicle revenue licence (road tax) through the Department of Motor Traffic. The licence must be renewed by the last day of the vehicle registration month.',
    category: 'Vehicle',
    eligibility: 'Registered vehicle owners in Sri Lanka with a valid certificate of fitness.',
    requiredDocuments: [
      { name: 'Vehicle Registration Certificate (Book)', description: 'Original vehicle registration book' },
      { name: 'Insurance Certificate', description: 'Valid motor insurance policy' },
      { name: 'Certificate of Fitness (COF)', description: 'For vehicles over 3 years old' },
    ],
    processingTime: '1–3 working days',
    governmentFee: 'Varies by vehicle type and engine capacity (LKR 1,000–15,000)',
    iconName: 'Car',
  },
  {
    id: 'vehicle-transfer',
    title: 'Vehicle Ownership Transfer',
    shortDescription: 'Transfer vehicle ownership to a new owner',
    description:
      'Submit a request to transfer vehicle ownership through the Department of Motor Traffic. Both buyer and seller details are required.',
    category: 'Vehicle',
    eligibility: 'Registered vehicle owners transferring ownership to another person.',
    requiredDocuments: [
      { name: 'Revenue Licence', description: 'Valid and up-to-date revenue licence' },
      { name: 'NICs of Seller and Buyer', description: 'Both parties national identity cards' },
      { name: 'Absolute Bill of Sale', description: 'Signed sale agreement notarized by a Justice of the Peace' },
      { name: 'Certificate of Fitness', description: 'If applicable' },
    ],
    processingTime: '7–14 working days',
    governmentFee: 'LKR 1,000 + stamp duty based on vehicle value',
    iconName: 'Car',
  },
  {
    id: 'land-deed',
    title: 'Land Deed Registration',
    shortDescription: 'Register a land deed at the Land Registry',
    description:
      'Register a property deed at the relevant Divisional Land Registry office to legally record ownership of land or buildings.',
    category: 'Land',
    eligibility: 'Property owners and buyers conducting legitimate land transactions.',
    requiredDocuments: [
      { name: 'Notarized Deed', description: 'Prepared by a licensed notary public' },
      { name: 'Survey Plan', description: 'Approved survey plan from the Survey Department' },
      { name: 'NICs of Parties', description: 'Both vendor and purchaser identity cards' },
      { name: 'Tax Clearance Certificate', description: 'From the Inland Revenue Department' },
    ],
    processingTime: '7–21 working days',
    governmentFee: 'Stamp duty applies (variable based on property value)',
    iconName: 'MapPin',
  },
  {
    id: 'police-clearance',
    title: 'Police Clearance Report',
    shortDescription: 'Obtain a police clearance certificate',
    description:
      'A Police Clearance Report (PCR) confirms that the applicant has no criminal record in Sri Lanka. Required for employment, visa, and immigration applications.',
    category: 'Police',
    eligibility: 'Any Sri Lankan citizen or foreign national with a residential address in Sri Lanka.',
    requiredDocuments: [
      { name: 'NIC or Passport', description: 'Valid identification document' },
      { name: 'Proof of Address', description: 'Utility bill or GS certificate' },
      { name: 'One Passport Photo', description: '35×45mm, white background' },
    ],
    processingTime: '7–14 working days',
    governmentFee: 'LKR 500',
    iconName: 'Shield',
  },
  {
    id: 'business-permit',
    title: 'Business Permit',
    shortDescription: 'Apply for a business operating permit from your Pradeshiya Sabha',
    description:
      'Businesses operating within a Pradeshiya Sabha area must obtain a business permit (Trade Licence) to operate legally. The permit must be renewed annually.',
    category: 'Permits',
    eligibility: 'Any individual or company operating a business within the jurisdiction.',
    requiredDocuments: [
      { name: 'NIC of Business Owner', description: 'National Identity Card' },
      { name: 'Proof of Business Address', description: 'Lease agreement or land ownership document' },
      { name: 'Health Certificate', description: 'Required for food-related businesses' },
      { name: 'Fire Safety Certificate', description: 'If applicable based on business type' },
    ],
    processingTime: '7–14 working days',
    governmentFee: 'Varies by business type (LKR 500–5,000)',
    iconName: 'Briefcase',
  },
  {
    id: 'complaint',
    title: 'Submit a Complaint',
    shortDescription: 'Submit a complaint to the relevant government authority',
    description:
      'Citizens can formally submit complaints related to government service delays, issues with infrastructure, or violations to the relevant authorities through GovConnect.',
    category: 'Complaints',
    eligibility: 'Any Sri Lankan citizen.',
    requiredDocuments: [
      { name: 'NIC', description: 'For identity verification' },
      { name: 'Supporting Evidence', description: 'Photos, documents, or videos related to the complaint (optional but recommended)' },
    ],
    processingTime: '14–30 working days',
    governmentFee: 'Free of charge',
    iconName: 'MessageSquare',
  },
];

export const servicesApi = {
  getAll: async (): Promise<Service[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(ALL_SERVICES), 500);
    });
  },
  getById: async (id: string): Promise<Service | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(ALL_SERVICES.find((s) => s.id === id));
      }, 300);
    });
  },
};

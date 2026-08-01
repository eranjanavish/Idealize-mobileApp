import { ServiceFormSchema } from '../types';

/**
 * Service-specific form schemas.
 * Each schema defines multi-step form structure driven by data,
 * so adding a new service only requires adding a new schema here.
 */
export const SERVICE_FORM_SCHEMAS: Record<string, ServiceFormSchema> = {
  'birth-certificate': {
    serviceId: 'birth-certificate',
    title: 'Birth Certificate Application',
    steps: [
      {
        title: 'Applicant Information',
        fields: [
          { name: 'applicantName', label: 'Full Name (as per NIC)', type: 'text', placeholder: 'Enter your full name', required: true },
          { name: 'nic', label: 'NIC Number', type: 'text', placeholder: '199512345V or 199512345678', required: true, validation: { pattern: /^[0-9]{9}[vVxX]$|^[0-9]{12}$/, patternMessage: 'Invalid NIC format' } },
          { name: 'mobile', label: 'Mobile Number', type: 'phone', placeholder: '07XXXXXXXX', required: true },
          { name: 'email', label: 'Email Address', type: 'email', placeholder: 'Enter email', required: true },
          { name: 'address', label: 'Current Address', type: 'textarea', placeholder: 'Enter your full address', required: true },
        ],
      },
      {
        title: 'Certificate Details',
        fields: [
          { name: 'certificateFor', label: 'Certificate is for', type: 'radio', required: true, options: [{ label: 'Myself', value: 'self' }, { label: 'My Child', value: 'child' }, { label: 'Another Person', value: 'other' }] },
          { name: 'personName', label: "Full Name of Person on Certificate", type: 'text', placeholder: 'Full name as registered', required: true },
          { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
          { name: 'placeOfBirth', label: 'District of Birth', type: 'dropdown', required: true, options: [
            { label: 'Colombo', value: 'colombo' }, { label: 'Gampaha', value: 'gampaha' }, { label: 'Kalutara', value: 'kalutara' },
            { label: 'Kandy', value: 'kandy' }, { label: 'Galle', value: 'galle' }, { label: 'Matara', value: 'matara' },
            { label: 'Hambantota', value: 'hambantota' }, { label: 'Jaffna', value: 'jaffna' }, { label: 'Other', value: 'other' },
          ]},
          { name: 'numberOfCopies', label: 'Number of Copies Required', type: 'dropdown', required: true, options: [
            { label: '1 Copy', value: '1' }, { label: '2 Copies', value: '2' }, { label: '3 Copies', value: '3' },
          ]},
        ],
      },
      {
        title: 'Documents',
        fields: [
          { name: 'nicPhoto', label: 'NIC Photo (Front)', type: 'document', required: true },
          { name: 'proofDocument', label: 'Proof of Relationship (if applicable)', type: 'document', required: false },
        ],
      },
    ],
  },

  'passport-new': {
    serviceId: 'passport-new',
    title: 'New Passport Application',
    steps: [
      {
        title: 'Personal Information',
        fields: [
          { name: 'fullName', label: 'Full Name (as per Birth Certificate)', type: 'text', placeholder: 'Enter your full name', required: true },
          { name: 'nic', label: 'NIC Number', type: 'text', placeholder: '199512345V or 199512345678', required: true },
          { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
          { name: 'gender', label: 'Gender', type: 'radio', required: true, options: [{ label: 'Male', value: 'male' }, { label: 'Female', value: 'female' }] },
          { name: 'mobile', label: 'Mobile Number', type: 'phone', placeholder: '07XXXXXXXX', required: true },
          { name: 'email', label: 'Email Address', type: 'email', placeholder: 'Enter email', required: true },
        ],
      },
      {
        title: 'Address & Emergency Contact',
        fields: [
          { name: 'permanentAddress', label: 'Permanent Address', type: 'textarea', placeholder: 'Full permanent address', required: true },
          { name: 'emergencyName', label: 'Emergency Contact Name', type: 'text', placeholder: 'Full name', required: true },
          { name: 'emergencyPhone', label: 'Emergency Contact Phone', type: 'phone', placeholder: '07XXXXXXXX', required: true },
          { name: 'passportType', label: 'Passport Type', type: 'radio', required: true, options: [{ label: 'Normal (10–14 days)', value: 'normal' }, { label: 'Urgent (3 days)', value: 'urgent' }] },
        ],
      },
      {
        title: 'Required Documents',
        fields: [
          { name: 'birthCertificate', label: 'Birth Certificate (Certified Copy)', type: 'document', required: true },
          { name: 'nicPhoto', label: 'NIC Front Photo', type: 'document', required: true },
          { name: 'passportPhoto', label: 'Passport Photo (White BG)', type: 'document', required: true },
          { name: 'gsCertificate', label: 'Grama Niladhari Certificate', type: 'document', required: true },
        ],
      },
    ],
  },

  'vehicle-revenue-licence': {
    serviceId: 'vehicle-revenue-licence',
    title: 'Vehicle Revenue Licence Renewal',
    steps: [
      {
        title: 'Vehicle Information',
        fields: [
          { name: 'vehicleNumber', label: 'Vehicle Registration Number', type: 'text', placeholder: 'e.g. CAB-1234', required: true },
          { name: 'vehicleType', label: 'Vehicle Type', type: 'dropdown', required: true, options: [
            { label: 'Motorcycle', value: 'motorcycle' }, { label: 'Three-Wheeler', value: 'three-wheeler' },
            { label: 'Car / Jeep', value: 'car' }, { label: 'Van', value: 'van' },
            { label: 'Bus', value: 'bus' }, { label: 'Lorry / Truck', value: 'truck' },
          ]},
          { name: 'engineCapacity', label: 'Engine Capacity (CC)', type: 'text', placeholder: 'e.g. 1500', required: true },
          { name: 'fuelType', label: 'Fuel Type', type: 'radio', required: true, options: [{ label: 'Petrol', value: 'petrol' }, { label: 'Diesel', value: 'diesel' }, { label: 'Electric', value: 'electric' }, { label: 'Hybrid', value: 'hybrid' }] },
        ],
      },
      {
        title: 'Owner Details',
        fields: [
          { name: 'ownerName', label: "Owner's Full Name", type: 'text', placeholder: 'As per vehicle registration', required: true },
          { name: 'nic', label: "Owner's NIC Number", type: 'text', placeholder: 'NIC number', required: true },
          { name: 'mobile', label: 'Mobile Number', type: 'phone', placeholder: '07XXXXXXXX', required: true },
          { name: 'address', label: 'Address', type: 'textarea', placeholder: 'Current address', required: true },
        ],
      },
      {
        title: 'Documents',
        fields: [
          { name: 'vehicleRegistration', label: 'Vehicle Registration Book (Photo)', type: 'document', required: true },
          { name: 'insurance', label: 'Insurance Certificate', type: 'document', required: true },
          { name: 'cof', label: 'Certificate of Fitness (if applicable)', type: 'document', required: false },
        ],
      },
    ],
  },

  'police-clearance': {
    serviceId: 'police-clearance',
    title: 'Police Clearance Certificate',
    steps: [
      {
        title: 'Personal Information',
        fields: [
          { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Enter your full name', required: true },
          { name: 'nic', label: 'NIC Number', type: 'text', placeholder: '199512345V or 199512345678', required: true },
          { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
          { name: 'mobile', label: 'Mobile Number', type: 'phone', placeholder: '07XXXXXXXX', required: true },
          { name: 'email', label: 'Email Address', type: 'email', placeholder: 'Enter email', required: true },
          { name: 'address', label: 'Current Address', type: 'textarea', placeholder: 'Full current address', required: true },
          { name: 'purpose', label: 'Purpose of PCR', type: 'dropdown', required: true, options: [
            { label: 'Employment Abroad', value: 'employment' }, { label: 'Immigration / PR', value: 'immigration' },
            { label: 'Visa Application', value: 'visa' }, { label: 'Local Employment', value: 'local' }, { label: 'Other', value: 'other' },
          ]},
        ],
      },
      {
        title: 'Documents',
        fields: [
          { name: 'nicPhoto', label: 'NIC Front Photo', type: 'document', required: true },
          { name: 'passportPhoto', label: 'Passport Photo', type: 'document', required: true },
          { name: 'proofOfAddress', label: 'Proof of Address (Utility Bill / GS Cert)', type: 'document', required: true },
        ],
      },
    ],
  },
};

export const getFormSchema = (serviceId: string): ServiceFormSchema | null => {
  return SERVICE_FORM_SCHEMAS[serviceId] ?? null;
};

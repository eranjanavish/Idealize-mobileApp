import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters'),
  nic: z.string().regex(/^[0-9]{9}[vVxX]$|^[0-9]{12}$/, 'Invalid NIC Number'),
  email: z.string().email('Invalid email address'),
  mobile: z.string().regex(/^[0-9]{10}$/, 'Invalid mobile number (10 digits expected)'),
  address: z.string().min(10, 'Address must be at least 10 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  nicFrontPhoto: z.string().min(1, 'NIC Front photo is required'),
  nicBackPhoto: z.string().min(1, 'NIC Back photo is required'),
});

export type RegisterFormData = z.infer<typeof registerSchema>;

import { z } from 'zod';

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters.')
    .max(100, 'Name must be under 100 characters.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(150, 'Email must be under 150 characters.'),
  subject: z
    .string()
    .trim()
    .min(2, 'Subject must be at least 2 characters.')
    .max(150, 'Subject must be under 150 characters.'),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(3000, 'Message must be under 3000 characters.'),
});

export type ContactFormInput = z.infer<typeof contactSchema>;

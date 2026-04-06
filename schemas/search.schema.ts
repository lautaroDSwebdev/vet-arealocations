import { z } from 'zod';
import { searchForm } from '@/mock/content';

export const searchSchema = z.object({
  location: z.string().min(1, searchForm.validationMessages.locationRequired),
  services: z.array(z.string()),
  animalType: z.string().optional(),
});

export type SearchFormValues = z.infer<typeof searchSchema>;

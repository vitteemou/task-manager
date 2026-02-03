import { z } from 'zod';

export const taskSchema = z.object({
  title: z.string().min(5, 'Minimum 5 characters'),
  description: z.string().max(500).optional(),
  status: z.enum(['todo', 'inProgress', 'done']),
  priority: z.enum(['low', 'medium', 'high']),
  deadline: z.string().min(1, 'Deadline is required'),
  tags: z.array(z.string()).min(1, 'Select at least one tag')
});

export type TaskSchema = z.infer<typeof taskSchema>;
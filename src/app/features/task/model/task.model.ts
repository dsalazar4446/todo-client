import { z } from "zod";
import { Attachment } from "./attachments";

export interface Task {
  id: string;
  title: string;
  description: string;
  completed?: boolean;
  createdAt?: string;
  userEmail: string;
  attachments?: Attachment[];
}

/**
 * Schema de validación de formularios (Zod 4)
 */
export const TaskFormSchema = z.object({
  title: z
    .string()
    .min(3, "Debe tener al menos 3 caracteres")
    .max(100, "Máximo 100 caracteres"),
  description: z
    .string()
    .max(300, "Máximo 300 caracteres")
    .optional()
    .or(z.literal("")),
  completed: z.boolean().default(false),
  attachments: z
    .array(z.instanceof(File))
    .max(5, "Máximo 5 archivos permitidos")
    .optional(),
});

export type TaskForm = z.infer<typeof TaskFormSchema>;

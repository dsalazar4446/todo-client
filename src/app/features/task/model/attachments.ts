import { z } from "zod";

/**
 * 🔹 Contrato de Attachment con el backend
 */
export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  createdAt: string;
}

/**
 * 🔹 Validación de formulario (solo para subida local)
 *    Zod v4 simplificado.
 */
export const AttachmentFormSchema = z.object({
  file: z
    .instanceof(File)
    .refine((f) => f.size < 5 * 1024 * 1024, "El archivo no debe superar 5 MB"),
});

export type AttachmentForm = z.infer<typeof AttachmentFormSchema>;

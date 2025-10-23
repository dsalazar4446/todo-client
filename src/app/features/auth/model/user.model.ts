import { z } from "zod";

/**
 * Interface de contrato con backend
 */
export interface User {
  id: string;
  email: string;
  createdAt: string;
}

export interface LoginUserResponse {
  user: User;
  token: string;
}

/**
 * Schema de validación (solo para formularios)
 * Adaptado a Zod v4
 */
export const UserFormSchema = z.object({
  email: z
    .string()
    .min(1, "El correo es obligatorio")
    .email("Formato de correo inválido"),
});

export type UserForm = z.infer<typeof UserFormSchema>;

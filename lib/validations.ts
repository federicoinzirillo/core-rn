import { z } from "zod";

// Login schema
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email è obbligatoria")
    .email("Formato email non valido"),
  password: z.string().min(6, "Password deve essere di almeno 6 caratteri"),
});

// Register schema
export const registerSchema = z
  .object({
    name: z
      .string()
      .min(2, "Nome deve essere di almeno 2 caratteri")
      .max(50, "Nome non può superare 50 caratteri"),
    email: z
      .string()
      .min(1, "Email è obbligatoria")
      .email("Formato email non valido"),
    password: z
      .string()
      .min(8, "Password deve essere di almeno 8 caratteri")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password deve contenere almeno una lettera minuscola, una maiuscola e un numero",
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Le password non coincidono",
    path: ["confirmPassword"],
  });

// Profile schema
export const profileSchema = z.object({
  name: z
    .string()
    .min(2, "Nome deve essere di almeno 2 caratteri")
    .max(50, "Nome non può superare 50 caratteri"),
  email: z.string().email("Formato email non valido"),
  bio: z.string().max(200, "Bio non può superare 200 caratteri").optional(),
});

// Type inference
export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ProfileFormData = z.infer<typeof profileSchema>;

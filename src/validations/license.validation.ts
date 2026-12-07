import { z } from "zod";

export const licenseIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const createLicenseSchema = z.object({
  name: z.string().trim().min(2).max(150),
  totalSeats: z.int().positive(),
  expiryDate: z.string().datetime().optional().nullable(),
});

export const updateLicenseSchema = z.object({
  name: z.string().trim().min(2).max(150).optional(),
  totalSeats: z.int().positive().optional(),
  expiryDate: z.string().datetime().optional().nullable(),
  version: z.number().int().positive(),
});

export const seatsUpdateSchema = z.object({
  seats: z.number().int().positive(),
  version: z.number().int().positive(),
});

export type CreateLicenseInput = z.infer<typeof createLicenseSchema>;
export type UpdateLicenseInput = z.infer<typeof updateLicenseSchema>;
export type seatsUpdateInput = z.infer<typeof seatsUpdateSchema>;

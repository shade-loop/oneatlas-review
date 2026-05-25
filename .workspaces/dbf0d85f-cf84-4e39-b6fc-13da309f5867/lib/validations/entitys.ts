import { z } from 'zod';

/**
 * Validation schema for Entity
 * Auto-generated with semantic intelligence
 */

export const EntityCreateSchema = z.object({
  name: z.string().min(1, "Must be at least 1 characters"),
});

export const EntityUpdateSchema = EntityCreateSchema.partial();

export type EntityCreateInput = z.infer<typeof EntityCreateSchema>;
export type EntityUpdateInput = z.infer<typeof EntityUpdateSchema>;

/**
 * Helper to validate Entity data
 */
export async function validateEntity(data: unknown) {
  try {
    return await EntityCreateSchema.parseAsync(data);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        errors: error.flatten().fieldErrors,
      };
    }
    throw error;
  }
}

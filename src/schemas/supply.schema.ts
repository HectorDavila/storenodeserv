import { z } from 'zod'

export const SupplySchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(3),
  category: z.enum(['Anesthesia', 'Hygiene', 'Resins', 'Instruments']),
  stock: z.number().int().nonnegative(),
  minStock: z.number().int().default(5),
  price: z.number().positive(),
})

export type Supply = z.infer<typeof SupplySchema>

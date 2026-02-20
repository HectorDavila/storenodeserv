import { z } from 'zod'

export const CreateOrderSchema = z.object({
  body: z.object({
    supplyId: z.string('Invalid supply ID format'),
    quantity: z.number().int().positive('Quantity must be at least 1'),
  }),
})

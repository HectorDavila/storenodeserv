import { Router } from 'express'
import { getSuppliesHandler, createOrderHandler } from '@/controllers/supply.js'
import { validate } from '@/middleware/validateResource.js'
import { CreateOrderSchema } from '@/schemas/order.schema.js'

const router = Router()

router.get('/', getSuppliesHandler)
router.post('/order', validate(CreateOrderSchema), createOrderHandler)

export default router

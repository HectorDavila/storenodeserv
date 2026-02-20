import { supplyService } from '@/services/supply/service.js'
import { Request, Response } from 'express'

export const getSuppliesHandler = async (req: Request, res: Response) => {
  const supplies = await supplyService.getAllSupplies()
  return res.json(supplies)
}

export const createOrderHandler = async (req: Request, res: Response) => {
  const { supplyId, quantity } = req.body

  try {
    const updatedSupply = await supplyService.updateStock(supplyId, quantity)
    return res.status(201).json({
      message: 'Order processed successfully',
      data: updatedSupply,
    })
  } catch (error: any) {
    if (error.message.includes('not found')) {
      return res.status(404).json({ error: error.message })
    }
    return res.status(400).json({ error: error.message })
  }
}

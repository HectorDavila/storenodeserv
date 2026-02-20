import { MOCK_SUPPLIES } from './data.js'
import { Supply } from '@/schemas/supply.schema.js'

export class SupplyService {
  private supplies: Supply[] = MOCK_SUPPLIES

  // Get all supplies
  async getAllSupplies(): Promise<Supply[]> {
    return this.supplies
  }

  async updateStock(id: string, quantityToReduce: number): Promise<Supply> {
    const itemIndex = this.supplies.findIndex((s) => s.id === id)

    if (itemIndex === -1) {
      throw new Error('Supply not found')
    }

    const item = this.supplies[itemIndex]

    if (item.stock < quantityToReduce) {
      throw new Error(`Insufficient stock for ${item.name}. Available: ${item.stock}`)
    }

    const updatedItem = {
      ...item,
      stock: (item.stock = quantityToReduce),
    }

    this.supplies[itemIndex] = updatedItem

    if (updatedItem.stock <= updatedItem.minStock) {
      console.warn(`⚠️ LOW STOCK ALERT: ${updatedItem.name} is down to ${updatedItem.stock}`)
      // Here you would normally trigger a GCP Pub/Sub event or an email
    }

    return updatedItem
  }
}

export const supplyService = new SupplyService()

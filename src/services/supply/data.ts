import { Supply } from '@/schemas/supply.schema.js'

export const MOCK_SUPPLIES: Supply[] = [
  { id: '1', name: 'Nitrile Gloves', category: 'Hygiene', stock: 50, minStock: 10, price: 15.5 },
  { id: '2', name: 'A2 Composite Resin', category: 'Resins', stock: 3, minStock: 5, price: 45.0 },
  {
    id: '3',
    name: 'Lidocaine Anesthesia',
    category: 'Anesthesia',
    stock: 20,
    minStock: 5,
    price: 30.0,
  },
]

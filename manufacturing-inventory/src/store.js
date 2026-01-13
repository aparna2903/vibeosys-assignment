import { configureStore, createSlice } from '@reduxjs/toolkit';

const initialProducts = [
  {
    id: 'p1', name: 'Gearbox Assembly', category: 'Finished', uom: 'units', expiry: '2026-12-31', totalCost: 5500,
    materials: [{ matId: 'm1', name: 'Steel Plate', qty: 10, price: 500, tax: 500, totalAmount: 5500 }]
  },
  {
    id: 'p2', name: 'Conveyor Roller', category: 'Semi finished', uom: 'units', expiry: '2026-08-15', totalCost: 3300,
    materials: [
      { matId: 'm2', name: 'Rubber Coating', qty: 2, price: 1000, tax: 200, totalAmount: 2200 },
      { matId: 'm3', name: 'Bearing', qty: 1, price: 1000, tax: 100, totalAmount: 1100 }
    ]
  },
  {
    id: 'p3', name: 'Control Panel', category: 'Finished', uom: 'box', expiry: '2027-01-10', totalCost: 13200,
    materials: [
      { matId: 'm4', name: 'Circuit Breaker', qty: 4, price: 2000, tax: 800, totalAmount: 8800 },
      { matId: 'm5', name: 'Wiring Kit', qty: 2, price: 2000, tax: 400, totalAmount: 4400 }
    ]
  },
  {
    id: 'p4', name: 'Hydraulic Piston', category: 'Semi finished', uom: 'units', expiry: '2026-11-20', totalCost: 4950,
    materials: [
      { matId: 'm6', name: 'Piston Rod', qty: 1, price: 3000, tax: 300, totalAmount: 3300 },
      { matId: 'm7', name: 'Seal Kit', qty: 1, price: 1500, tax: 150, totalAmount: 1650 }
    ]
  },
  {
    id: 'p5', name: 'Machine Coolant', category: 'Subsidiary', uom: 'ltr', expiry: '2028-05-05', totalCost: 2750,
    materials: [{ matId: 'm8', name: 'Concentrated Oil', qty: 5, price: 500, tax: 250, totalAmount: 2750 }]
  }
];

const inventorySlice = createSlice({
  name: 'inventory',
  initialState: { products: initialProducts },
  reducers: {
    saveProduct: (state, action) => {
      const index = state.products.findIndex(p => p.id === action.payload.id);
      if (index !== -1) state.products[index] = action.payload;
      else state.products.push(action.payload);
    },
    deleteProduct: (state, action) => {
      state.products = state.products.filter(p => p.id !== action.payload);
    }
  }
});

export const { saveProduct, deleteProduct } = inventorySlice.actions;
export const store = configureStore({ reducer: { inventory: inventorySlice.reducer } });
import { create } from 'zustand';
import { toast } from 'sonner';
import type { OrderStore, PersonOrders } from '@/types';

const DEFAULT_PERSONS = [
  "mouaz ui",
  "yahya",
  "mouaz react",
  "bashar",
  "zouhier",
  "aghyad",
  "baraa",
  "mumtaz keddah"
];

export const useOrderStore = create<OrderStore>((set, get) => ({
  // State
  persons: DEFAULT_PERSONS,
  selectedPerson: DEFAULT_PERSONS[0],
  orders: {},
  view: 'order',

  // Actions
  addPerson: (name: string) => {
    const trimmedName = name.trim();
    const { persons } = get();
    
    if (trimmedName && !persons.includes(trimmedName)) {
      set({ persons: [...persons, trimmedName], selectedPerson: trimmedName });
      toast.success('تم إضافة الشخص', {
        description: `تمت إضافة ${trimmedName} بنجاح`,
      });
    }
  },

  setSelectedPerson: (person: string) => {
    set({ selectedPerson: person });
  },

  addOrder: (pastryName: string, price: number, quantity: number = 1) => {
    const { selectedPerson, orders } = get();
    const personOrders = orders[selectedPerson] || [];
    const existingOrder = personOrders.find((o) => o.pastry === pastryName);

    let newOrders: PersonOrders;

    if (existingOrder) {
      newOrders = {
        ...orders,
        [selectedPerson]: personOrders.map((o) =>
          o.pastry === pastryName ? { ...o, quantity: o.quantity + quantity } : o
        ),
      };
    } else {
      newOrders = {
        ...orders,
        [selectedPerson]: [...personOrders, { pastry: pastryName, quantity, price }],
      };
    }

    set({ orders: newOrders });
    
    toast.success('تمت الإضافة', {
      description: `تم إضافة ${quantity} ${pastryName} لطلب ${selectedPerson}`,
    });
  },

  addOneToOrder: (person: string, pastryName: string) => {
    const { orders } = get();
    const personOrders = orders[person] || [];
    const existingOrder = personOrders.find((o) => o.pastry === pastryName);

    if (existingOrder) {
      set({
        orders: {
          ...orders,
          [person]: personOrders.map((o) =>
            o.pastry === pastryName ? { ...o, quantity: o.quantity + 1 } : o
          ),
        },
      });
    }
  },

  removeOrder: (person: string, pastryName: string) => {
    const { orders } = get();
    const personOrders = orders[person] || [];
    const existingOrder = personOrders.find((o) => o.pastry === pastryName);

    if (existingOrder && existingOrder.quantity > 1) {
      set({
        orders: {
          ...orders,
          [person]: personOrders.map((o) =>
            o.pastry === pastryName ? { ...o, quantity: o.quantity - 1 } : o
          ),
        },
      });
    } else {
      set({
        orders: {
          ...orders,
          [person]: personOrders.filter((o) => o.pastry !== pastryName),
        },
      });
    }
  },

  setView: (view: 'order' | 'summary' | 'invoice') => {
    set({ view });
  },

  resetOrders: () => {
    set({ orders: {} });
    toast.info('تم تصفير الطلبات');
  },
}));

// Selectors
export const selectPersonOrders = (state: OrderStore, person: string) => 
  state.orders[person] || [];

export const selectCalculatePersonTotal = (state: OrderStore, person: string): number => {
  const personOrders = state.orders[person] || [];
  return personOrders.reduce((sum, order) => sum + order.price * order.quantity, 0);
};

export const selectCalculateGrandTotal = (state: OrderStore): number => {
  const { orders } = state;
  return Object.keys(orders).reduce((sum, person) => {
    const personOrders = orders[person] || [];
    return sum + personOrders.reduce((personSum, order) => personSum + order.price * order.quantity, 0);
  }, 0);
};

export const selectHasOrders = (state: OrderStore): boolean => {
  return Object.keys(state.orders).some(person => state.orders[person]?.length > 0);
};

/**
 * Common types for the pastry ordering system
 */

export interface Pastry {
  name: string;
  price: number;
}

export interface Order {
  pastry: string;
  quantity: number;
  price: number;
}

export interface PersonOrders {
  [person: string]: Order[];
}

export type OrderView = 'order' | 'summary' | 'invoice';

export interface OrderState {
  persons: string[];
  selectedPerson: string;
  orders: PersonOrders;
  view: OrderView;
}

export interface OrderActions {
  addPerson: (name: string) => void;
  setSelectedPerson: (person: string) => void;
  addOrder: (pastryName: string, price: number, quantity: number) => void;
  addOneToOrder: (person: string, pastryName: string) => void;
  removeOrder: (person: string, pastryName: string) => void;
  setView: (view: OrderView) => void;
  resetOrders: () => void;
}

export type OrderStore = OrderState & OrderActions;

import { useOrderStore, selectCalculatePersonTotal, selectHasOrders } from '@/app/store/orderStore';

export const useOrderSummary = () => {
  const orders = useOrderStore((state) => state.orders);
  const persons = useOrderStore((state) => state.persons);
  const addOneToOrder = useOrderStore((state) => state.addOneToOrder);
  const removeOrder = useOrderStore((state) => state.removeOrder);

  const calculatePersonTotal = (person: string) => {
    const state = useOrderStore.getState();
    return selectCalculatePersonTotal(state, person);
  };

  const hasOrders = useOrderStore(selectHasOrders);

  return {
    orders,
    persons,
    addOneToOrder,
    removeOrder,
    calculatePersonTotal,
    hasOrders,
  };
};

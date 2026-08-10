import { useOrderStore } from '@/app/store/orderStore';
import { PASTRIES } from '../data/pastries';

export const usePastryMenu = () => {
  const addOrder = useOrderStore((state) => state.addOrder);

  const handleAddOrder = (pastryName: string, price: number, quantity: number = 1) => {
    addOrder(pastryName, price, quantity);
  };

  return {
    pastries: PASTRIES,
    handleAddOrder,
  };
};

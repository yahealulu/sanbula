import { useOrderStore, selectCalculatePersonTotal, selectCalculateGrandTotal, selectHasOrders } from '@/app/store/orderStore';
import { sendViaWhatsApp, downloadInvoice } from '../../invoices/services/invoiceService';

export const useFinalInvoice = () => {
  const orders = useOrderStore((state) => state.orders);
  const hasOrders = useOrderStore(selectHasOrders);

  const calculatePersonTotal = (person: string) => {
    const state = useOrderStore.getState();
    return selectCalculatePersonTotal(state, person);
  };

  const calculateGrandTotal = () => {
    const state = useOrderStore.getState();
    return selectCalculateGrandTotal(state);
  };

  const handleSendWhatsApp = () => {
    const message = `🥐 طلب من سنبلة\n\n${Object.keys(orders).map(person => {
      const personOrders = orders[person];
      if (personOrders.length === 0) return '';
      return `👤 ${person}:\n${personOrders.map(order => `  • ${order.pastry} × ${order.quantity} = ${order.price * order.quantity} ل.س\n`).join('')}  المجموع: ${calculatePersonTotal(person)} ل.س\n`;
    }).join('')}\n💰 المجموع الكلي: ${calculateGrandTotal()} ل.س`;
    
    sendViaWhatsApp(message);
  };

  const handleDownloadInvoice = () => {
    downloadInvoice(orders, calculatePersonTotal, calculateGrandTotal);
  };

  return {
    orders,
    hasOrders,
    calculatePersonTotal,
    calculateGrandTotal,
    handleSendWhatsApp,
    handleDownloadInvoice,
  };
};

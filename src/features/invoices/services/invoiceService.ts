/**
 * Invoice generation and export services
 */

import type { PersonOrders } from '@/types';

export const generateWhatsAppMessage = (
  orders: PersonOrders,
  calculatePersonTotal: (person: string) => number,
  calculateGrandTotal: () => number
): string => {
  let message = "🥐 طلب من سنبلة\n\n";
  
  Object.keys(orders).forEach((person) => {
    const personOrders = orders[person];
    if (personOrders.length > 0) {
      message += `👤 ${person}:\n`;
      personOrders.forEach((order) => {
        message += `  • ${order.pastry} × ${order.quantity} = ${order.price * order.quantity} ل.س\n`;
      });
      message += `  المجموع: ${calculatePersonTotal(person)} ل.س\n\n`;
    }
  });

  message += `💰 المجموع الكلي: ${calculateGrandTotal()} ل.س`;
  
  return message;
};

export const getWhatsAppUrl = (message: string, phoneNumber: string = '963938230778'): string => {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
};

export const sendViaWhatsApp = (message: string, phoneNumber?: string): void => {
  const url = getWhatsAppUrl(message, phoneNumber);
  window.open(url, "_blank");
};

export const generateInvoiceText = (
  orders: PersonOrders,
  calculatePersonTotal: (person: string) => number,
  calculateGrandTotal: () => number
): string => {
  let invoiceText = "🌾 فاتورة سنبلة - معجنات طازجة\n";
  invoiceText += "=".repeat(40) + "\n\n";

  Object.keys(orders).forEach((person) => {
    const personOrders = orders[person];
    if (personOrders && personOrders.length > 0) {
      invoiceText += `👤 ${person}\n`;
      invoiceText += "-".repeat(40) + "\n";
      personOrders.forEach((order) => {
        invoiceText += `  ${order.pastry} × ${order.quantity}\n`;
        invoiceText += `  ${order.price.toLocaleString()} × ${order.quantity} = ${(
          order.price * order.quantity
        ).toLocaleString()} ل.س\n\n`;
      });
      invoiceText += `  المجموع: ${calculatePersonTotal(person).toLocaleString()} ل.س\n`;
      invoiceText += "=".repeat(40) + "\n\n";
    }
  });

  invoiceText += `💰 المجموع الكلي: ${calculateGrandTotal().toLocaleString()} ل.س\n`;
  invoiceText += "=".repeat(40) + "\n";
  invoiceText += `التاريخ: ${new Date().toLocaleDateString("ar-SY")}\n`;
  invoiceText += `الوقت: ${new Date().toLocaleTimeString("ar-SY")}\n`;

  return invoiceText;
};

export const downloadInvoice = (
  orders: PersonOrders,
  calculatePersonTotal: (person: string) => number,
  calculateGrandTotal: () => number
): void => {
  const invoiceText = generateInvoiceText(orders, calculatePersonTotal, calculateGrandTotal);
  
  const blob = new Blob([invoiceText], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `فاتورة-سنبلة-${new Date().toISOString().split("T")[0]}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

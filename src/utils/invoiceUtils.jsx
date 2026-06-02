import React, { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import { Download, Printer, Share2 } from "lucide-react";

export default function InvoicePage() {
  const { state } = useLocation();
  const order = state?.order;

  const printRef = useRef();

  // Auto-generated invoice number
  const [invoiceNo] = useState(() => {
    return "INV-" + Date.now().toString().slice(-6);
  });

  // GST Settings
  const GST_PERCENT = 18;
  const gstAmount = (order.total_amount * GST_PERCENT) / 100;
  const grandTotal = order.total_amount + gstAmount;

  // Print Invoice
  const handlePrint = () => {
    window.print();
  };

  // WhatsApp Share
  const handleWhatsAppShare = () => {
    const message = `Invoice ${invoiceNo}%0AOrder Amount: ₹${grandTotal}`;
    window.open(`https://wa.me/?text=${message}`, "_blank");
  };

  // Email Share
  const handleEmailShare = () => {
    window.location.href = `mailto:?subject=Invoice ${invoiceNo}&body=Invoice Amount: ₹${grandTotal}`;
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* HEADER BUTTONS */}
      <div className="flex justify-between mb-6">
        <h1 className="text-xl font-bold">Invoice</h1>

        <div className="flex gap-2">
        <button
  onClick={handlePrint}
  className="flex items-center gap-2 !bg-blue-600 text-white px-4 py-2 rounded"
>
  <Printer size={18} /> Print
</button>

<button
  onClick={handleWhatsAppShare}
  className="flex items-center gap-2 !bg-green-600 text-white px-4 py-2 rounded"
>
  <Share2 size={18} /> WhatsApp
</button>

<button
  onClick={handleEmailShare}
  className="flex items-center gap-2 !bg-gray-700 text-white px-4 py-2 rounded"
>
  Email
</button>

        </div>
      </div>

      {/* INVOICE CARD */}
      <div ref={printRef} className="bg-white shadow rounded-lg p-6 border">

        {/* LOGO + COMPANY INFO */}
        <div className="flex justify-between items-center border-b pb-4">
          <div>
            <h2 className="text-2xl font-bold text-indigo-700">YOUR STORE</h2>
            <p className="text-gray-600 text-sm">123 Street, India</p>
            <p className="text-gray-600 text-sm">Phone: +91 9876543210</p>
          </div>

          <img
            src="/logo.png"
            alt="Logo"
            className="h-16 w-16 object-contain"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/80";
            }}
          />
        </div>

        {/* INVOICE INFO */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <p className="font-medium text-gray-700">Invoice No:</p>
            <p className="font-bold">{invoiceNo}</p>

            <p className="font-medium text-gray-700 mt-3">Invoice Date:</p>
            <p className="font-bold">{new Date().toLocaleDateString()}</p>
          </div>

          <div>
            <p className="font-medium text-gray-700">Customer:</p>
            <p className="font-bold">{order.customer_name}</p>
            <p className="text-gray-700">{order.phone}</p>
            <p className="text-gray-700">{order.address}</p>
          </div>
        </div>

        {/* ITEMS TABLE */}
        <table className="w-full mt-6 border">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2 border">Item</th>
              <th className="p-2 border">Qty</th>
              <th className="p-2 border">Price</th>
              <th className="p-2 border">Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item, i) => (
              <tr key={i} className="border">
                <td className="p-2 border">{item.name}</td>
                <td className="p-2 border">{item.qty}</td>
                <td className="p-2 border">₹{item.price}</td>
                <td className="p-2 border">₹{item.total}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* PRICE SUMMARY */}
        <div className="mt-6 w-64 ml-auto">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>₹{order.total_amount}</span>
          </div>

          <div className="flex justify-between text-sm mt-1">
            <span>GST ({GST_PERCENT}%)</span>
            <span>₹{gstAmount.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-lg font-bold border-t mt-2 pt-2">
            <span>Grand Total</span>
            <span>₹{grandTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* SIGNATURE */}
        <div className="mt-10 text-right">
          <p className="font-medium">Authorised Signature</p>
          <div className="h-12"></div>
          <p className="text-sm text-gray-600">________________________</p>
        </div>

        {/* FOOTER */}
        <p className="text-center text-gray-500 text-sm mt-6">
          Thank you for your purchase!
        </p>
      </div>
    </div>
  );
}

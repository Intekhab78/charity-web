import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle, Truck } from "lucide-react";

export default function OrderTrackingPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const order = state?.order || null;
  const [progress, setProgress] = useState(0);

  // Real order item (first item)
  const item = order?.items?.[0];
console.log("ORDER ITEMS :: ", order.items);

  // Step names
  const steps = [
    "Order Placed",
    "Packed",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];

  // Auto progress animation
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev < 4 ? prev + 1 : 4));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Top Header */}
      <div className="bg-white shadow-sm p-4 flex items-center justify-between sticky top-0 z-50">
      
  {/* LEFT — TITLE */}
  <h1 className="font-semibold text-lg">Your Order</h1>

  {/* RIGHT — BACK BUTTON */}
  <button 
    onClick={() => navigate(-1)} 
    className="text-sm text-blue-600"
  >
    ← Back
  </button>
</div>


      {/* Delivery Banner */}
      <div className="bg-green-600 text-white p-5 text-center font-semibold text-xl">
        {progress < 4 ? "Arriving Soon" : "Delivered"}
      </div>

      {/* Estimated Delivery */}
      <div className="bg-white p-4 shadow-sm mt-2">
        <p className="text-gray-500 text-sm">Estimated Delivery</p>
        <h2 className="text-2xl font-bold text-green-700">Tomorrow • Tue, Jan 28</h2>
      </div>

      {/* Product Summary */}
      <div className="bg-white p-4 mt-3 shadow-sm flex gap-4">
        <img
          src={item?.image || "https://via.placeholder.com/80"}
          alt="Product"
          className="w-20 h-20 object-cover rounded"
        />
        <div>
          <h3 className="font-semibold text-gray-800 text-sm">
            {item?.name || "Product Name"}
          </h3>
          <p className="text-gray-500 text-xs">
            Qty: {item?.qty || 1}
          </p>
        </div>
      </div>

      {/* Delivery Address */}
      <div className="bg-white p-4 mt-3 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-2">Delivery Address</h3>
        <p className="text-sm text-gray-600">{order?.customer_name || "Customer Name"}</p>
        <p className="text-sm text-gray-600">{order?.address || "Address Not Provided"}</p>
        <p className="text-sm text-gray-600">Phone: {order?.phone || "0000000000"}</p>
      </div>

      {/* Progress Title */}
      <div className="p-4 text-gray-800 font-semibold mt-3">Tracking Progress</div>

      {/* Amazon Style Progress */}
      <div className="bg-white p-4 shadow-sm">
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 top-0 h-full w-1 bg-gray-200 rounded" />

          {/* Truck Icon */}
          <div
            className="absolute left-2 transition-all duration-500"
            style={{ top: `${progress * 60}px` }}
          >
            <Truck className="text-blue-600" />
          </div>

          {/* Steps */}
          <div className="flex flex-col gap-10 ml-12">
            {steps.map((step, i) => (
              <div key={i} className="flex items-center gap-3">
                {progress >= i ? (
                  <CheckCircle className="text-green-600" size={22} />
                ) : (
                  <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
                )}
                <span
                  className={`text-sm ${
                    progress >= i ? "text-green-600 font-medium" : "text-gray-500"
                  }`}
                >
                  {step}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const OrderSuccess = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const normalizeOrder = (order) => {
    if (!order) return null;

    const backendData = order.data || {};
    const orderId =
      order.order_number ||
      backendData.order_number ||
      order.order_id ||
      backendData.id ||
      localStorage.getItem("lastOrderId");

    if (!orderId) return null;

    return {
      ...order,
      ...backendData,
      order_id: orderId,
      total_amount:
        Number(order.total_amount) ||
        Number(order.total) ||
        Number(backendData.grand_total) ||
        0,
    };
  };

  // ✔ Create a single variable that always holds order data
  const savedOrder = useMemo(() => {
    if (state?.order) {
      return normalizeOrder(state.order); // from navigation
    }

    try {
      const stored =
        localStorage.getItem("lastOrder") ||
        localStorage.getItem("SuccessOrder");
      return stored ? normalizeOrder(JSON.parse(stored)) : null;
    } catch {
      return null;
    }
  }, [state]);

  // ✔ Extract order ID from saved order OR localStorage
  const orderId =
    savedOrder?.order_id ||
    savedOrder?.order_number ||
    localStorage.getItem("lastOrderId");

  // ✔ Save latest order into localStorage
  useEffect(() => {
    if (savedOrder) {
      localStorage.setItem("lastOrder", JSON.stringify(savedOrder));

      if (savedOrder.order_id) {
        localStorage.setItem("lastOrderId", savedOrder.order_id);
      }
    }
  }, [savedOrder]);

  // ❌ If no order found
  if (!orderId) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-bold text-red-600">Order Not Found</h2>
        <p className="text-gray-500 mt-2">
          We could not retrieve your order. Please try again.
        </p>
      </div>
    );
  }

  // ✔ Redirect to details page
  const goToOrderDetails = () => {
    navigate(`/order_details/${orderId}`, {
      state: { order: savedOrder },
    });
  };

  return (
    <div className="w-full h-screen flex flex-col justify-center items-center bg-gray-50 p-6">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md text-center">
        <h1 className="text-2xl font-bold text-green-600">
          Payment Successful!
        </h1>

        <p className="text-gray-700 mt-3">Thank you for your order</p>

        <div className="mt-5 bg-gray-100 p-4 rounded">
          <p className="text-lg">
            <strong>Order ID:</strong> {orderId}
          </p>
        </div>

        <button
          className="mt-6 w-full px-4 py-2 !bg-blue-600 text-white rounded hover:!bg-blue-700"
          onClick={goToOrderDetails}
        >
          View Order Details
        </button>
      </div>

      <style>{`
        .confetti {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 0;
          pointer-events: none;
          z-index: 9999;
          animation: drop 2s ease-in-out forwards;
          background-image: radial-gradient(#ff7eb3 4px, transparent 4px),
            radial-gradient(#ffbb54 4px, transparent 4px),
            radial-gradient(#8bff76 4px, transparent 4px),
            radial-gradient(#77e6ff 4px, transparent 4px);
          background-size: 20px 20px;
        }
        @keyframes drop {
          0% { height: 0; opacity: 1; }
          100% { height: 200vh; opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default OrderSuccess;

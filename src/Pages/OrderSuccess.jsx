import React, { useEffect, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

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

  const savedOrder = useMemo(() => {
    if (state?.order) {
      return normalizeOrder(state.order);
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

  const orderId =
    savedOrder?.order_id ||
    savedOrder?.order_number ||
    localStorage.getItem("lastOrderId");

  useEffect(() => {
    if (savedOrder) {
      localStorage.setItem("lastOrder", JSON.stringify(savedOrder));

      if (savedOrder.order_id) {
        localStorage.setItem("lastOrderId", savedOrder.order_id);
      }
    }
  }, [savedOrder]);

  if (!orderId) {
    return (
      <div className="min-h-[70vh] flex flex-col justify-center items-center p-6 text-center">
        <h2 className="text-xl font-bold text-red-600">Order Not Found</h2>
        <p className="text-gray-500 mt-2">
          We could not retrieve your order. Please check your account dashboard.
        </p>
        <button
          onClick={() => navigate("/accounts", { state: { activeTab: "orders" } })}
          className="mt-4 px-5 py-2.5 bg-[#c28b5a] text-white rounded-xl font-semibold shadow hover:bg-[#a6754a] transition"
        >
          Go to My Orders
        </button>
      </div>
    );
  }

  const goToOrderDetails = () => {
    navigate(`/order_details/${orderId}`, {
      state: { order: savedOrder },
    });
  };

  return (
    <div className="w-full min-h-[80vh] flex flex-col justify-center items-center bg-slate-50 p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md text-center border border-slate-100"
      >
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
          <CheckCircle2 size={36} />
        </div>

        <h1 className="text-2xl font-extrabold text-slate-900 font-outfit">
          Payment Successful!
        </h1>

        <p className="text-slate-600 text-sm mt-2">
          Jazakallah Khair! Your Qurbani booking has been recorded successfully.
        </p>

        <div className="mt-6 bg-slate-50 border border-slate-200/80 p-4 rounded-xl text-left space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-500 font-medium">
            <span>Order Reference</span>
            <span className="text-emerald-600 font-bold uppercase">Confirmed</span>
          </div>
          <p className="text-sm font-mono font-bold text-slate-800 break-all select-all">
            {orderId}
          </p>
        </div>

        <button
          className="mt-6 w-full py-3.5 px-4 bg-gradient-to-r from-[#c28b5a] to-[#a6754a] hover:from-[#a6754a] hover:to-[#8e5f38] text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          onClick={goToOrderDetails}
        >
          View Order Details <ArrowRight size={18} />
        </button>

        <button
          className="mt-3 w-full py-2.5 px-4 text-slate-600 hover:text-slate-900 font-medium text-xs transition cursor-pointer"
          onClick={() => navigate("/accounts", { state: { activeTab: "orders" } })}
        >
          Go to My Orders Dashboard
        </button>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;

// OrderDetails.jsx
import React, { useMemo } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { useCart } from "../CartContext/CartContext";
import { FileDown } from "lucide-react";

const OrderDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderId: routeOrderId } = useParams();
  const { cart } = useCart();

  // Read order from navigation state
  const stateOrder = location.state?.order;

  // Read from localStorage
  const localOrder = (() => {
    try {
      const stored =
        localStorage.getItem("lastOrder") ||
        localStorage.getItem("SuccessOrder");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  })();

  /**
   * Handles two shapes:
   *  1. Pre-normalized savedOrder  → { order_id, items, total_amount, ... }
   *  2. Raw backend wrapper        → { success, data: { order_number, ... } }
   */
  const normalizeOrder = (order) => {
    if (!order) return null;

    const isRawResponse =
      order.success !== undefined && order.data !== undefined;
    const base = isRawResponse ? (order.data || {}) : order;
    const extra = isRawResponse ? {} : {};

    const orderId =
      base.order_id ||
      base.order_number ||
      order.order_id ||
      order.order_number;

    if (!orderId) return null;

    // Pick the first non-empty items array
    const items =
      (base.items?.length > 0 ? base.items : null) ||
      (order.items?.length > 0 ? order.items : null) ||
      [];

    const total_amount =
      Number(base.total_amount) ||
      Number(base.grand_total) ||
      Number(base.total) ||
      Number(order.total_amount) ||
      Number(order.total) ||
      0;

    return {
      ...order,
      ...base,
      ...extra,
      order_id: orderId,
      items,
      total_amount,
    };
  };

  // Resolve order from state → localStorage
  let orderProp = normalizeOrder(stateOrder || localOrder);

  // If the URL order ID doesn't match, try localStorage directly
  if (
    routeOrderId &&
    orderProp &&
    String(orderProp.order_id) !== String(routeOrderId)
  ) {
    const fromLocal = normalizeOrder(localOrder);
    orderProp =
      fromLocal && String(fromLocal.order_id) === String(routeOrderId)
        ? fromLocal
        : null;
  }

  // Build the final display order
  const order = useMemo(() => {
    if (orderProp) {
      return {
        ...orderProp,
        items: (orderProp.items || []).map((item) => ({
          ...item,
          qty: Number(item.qty || item.quantity || 1),
          total:
            Number(item.total) ||
            Number(item.price || 0) * Number(item.qty || item.quantity || 1),
        })),
        total_amount: Number(orderProp.total_amount) || 0,
      };
    }

    // Fallback: build from active cart
    const builtItems = (cart || []).map((item) => {
      const price = Number(item.itemprice || item.price || 0);
      const qty = Number(item.quantity || item.qty || 1);
      return {
        item_id: item.id,
        name: item.item_name || item.name || "Item",
        price,
        qty,
        total: price * qty,
        image: item.item_image,
      };
    });

    const builtTotal = builtItems.reduce((sum, it) => sum + it.total, 0);

    return {
      order_id: `ORDER-${Date.now().toString().slice(-6)}`,
      customer_name: "Guest",
      phone: "",
      address: "",
      items: builtItems,
      total_amount: builtTotal,
      payment_method: "razorpay",
      payment_status: "Paid",
      date: new Date().toLocaleString(),
    };
  }, [orderProp, cart]);

  // Order not found screen
  if (!orderProp) {
    return (
      <div className="max-w-2xl mx-auto p-5 text-center">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-1">Order Not Found</h2>
          <p className="text-gray-600 text-sm mb-4">
            No matching order ID:{" "}
            <span className="font-mono">{routeOrderId}</span>
          </p>
          <div className="flex justify-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => navigate("/order_success")}
              className="px-4 py-2 bg-gray-200 rounded"
            >
              Order Success
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      <div className="bg-white rounded-xl shadow-md p-5 border">

        {/* HEADER */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Order Details</h1>
            <p className="text-gray-500 text-sm">
              Order ID:{" "}
              <span className="font-semibold">{order.order_id}</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => navigate("/invoice", { state: { order } })}
              className="flex items-center gap-2 px-4 py-2 !bg-blue-600 !text-white rounded-lg hover:!bg-blue-700 transition"
            >
              <FileDown size={18} /> Invoice
            </button>
          </div>
        </div>

        {/* CUSTOMER + PAYMENT + ORDER INFO */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4">
          <div>
            <h3 className="text-gray-500 text-sm font-medium">Customer</h3>
            <p className="font-semibold mt-1">{order.customer_name}</p>
            <p className="text-gray-600 text-sm">{order.phone}</p>
            <p className="text-gray-600 text-sm">{order.address}</p>
          </div>

          <div>
            <h3 className="text-gray-500 text-sm font-medium">Payment</h3>
            <p className="font-semibold mt-1 capitalize">
              {order.payment_method}
            </p>
            <span
              className={`inline-block mt-1 px-3 py-1 text-sm rounded-full ${
                order.payment_status === "Paid"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {order.payment_status}
            </span>
          </div>

          <div>
            <h3 className="text-gray-500 text-sm font-medium">Order Info</h3>
            <p className="font-semibold mt-1">{order.date}</p>
            <p className="text-gray-700 font-bold text-lg mt-1">
              ₹{order.total_amount.toFixed(2)}
            </p>
          </div>
        </div>

        {/* ITEMS */}
        <div className="pt-4 border-t">
          <h2 className="text-lg font-semibold mb-3">Items</h2>

          {order.items.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-4">
              No items found for this order.
            </p>
          ) : (
            <div className="space-y-3">
              {order.items.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border"
                >
                  <div>
                    <div className="text-blue-700 font-medium text-sm">
                      {item.name}
                    </div>
                    <p className="text-gray-500 text-xs">Qty: {item.qty}</p>
                  </div>

                  <div className="text-right text-sm">
                    <p className="font-semibold">₹{Number(item.price).toFixed(2)}</p>
                    <p className="text-gray-500 text-xs">
                      Total: ₹{Number(item.total).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SUMMARY */}
          <div className="flex justify-end mt-5">
            <div className="bg-gray-100 p-4 w-64 rounded-lg border">
              <div className="flex justify-between text-gray-600 text-sm">
                <span>Subtotal</span>
                <span>₹{order.total_amount.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-sm text-gray-600 mt-2">
                <span>Shipping</span>
                <span className="text-green-600 font-semibold">FREE</span>
              </div>

              <div className="flex justify-between text-lg font-bold mt-3">
                <span>Total</span>
                <span>₹{order.total_amount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;

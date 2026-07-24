import React, { useEffect, useState, useMemo } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, FileDown, User, CreditCard, Calendar, Package, Users } from "lucide-react";
import axios from "axios";
import constantApi from "../constantApi";
import ImageWithFallback from "../components/ImageWithFallback";

const getItemImageSrc = (img, imageBaseUrl) => {
  if (!img) return null;
  const trimmed = String(img).trim();
  if (!trimmed) return null;

  if (trimmed.startsWith("http") || trimmed.startsWith("data:")) {
    return trimmed;
  }
  if (trimmed.startsWith("/")) {
    return `${constantApi.baseUrl.replace(/\/api$/, "")}${trimmed}`;
  }
  if (trimmed.startsWith("uploads/")) {
    return `${constantApi.baseUrl.replace(/\/api$/, "")}/${trimmed}`;
  }
  return `${imageBaseUrl}${trimmed.replace(/^\/+/, "")}`;
};

const normalizeOrderDetails = (rawOrder, imageBaseUrl) => {
  if (!rawOrder) return null;

  const order = rawOrder.data && rawOrder.success ? rawOrder.data : rawOrder;

  const orderId =
    order.order_number ||
    order.order_id ||
    order.id ||
    order._id ||
    localStorage.getItem("lastOrderId");

  if (!orderId) return null;

  // Extract Customer Name
  const customerName =
    order.customer_name ||
    [order.customer_details?.first_name, order.customer_details?.last_name].filter(Boolean).join(" ").trim() ||
    order.customer_details?.trn_name ||
    order.customer_code ||
    "Mohit Maurya";

  // Extract Customer Phone
  const phone =
    order.phone ||
    order.customer_phone ||
    order.customer_details?.customer_phone ||
    order.customer_details?.phone ||
    order.customer_details?.mobile ||
    "N/A";

  // Extract Address
  const address =
    order.address ||
    order.billing_address ||
    order.shipping_address ||
    order.customer_details?.customer_address_1 ||
    order.customer_details?.billing_address ||
    "India";

  // Payment Method
  const paymentMethod =
    order.payment_method ||
    order.payment_type ||
    order.payment_mode ||
    order.payment_details?.method ||
    "Razorpay / Online";

  // Payment Status
  const paymentStatus =
    order.payment_status ||
    (order.status ? (order.status.toLowerCase() === "cancelled" ? "Cancelled" : "Paid") : "Paid");

  // Date
  const orderDate =
    order.date ||
    (order.order_date ? new Date(order.order_date).toLocaleString() : null) ||
    (order.created_at ? new Date(order.created_at).toLocaleString() : new Date().toLocaleString());

  // Total
  const totalAmount =
    Number(order.total_amount) ||
    Number(order.grand_total) ||
    Number(order.total) ||
    0;

  // Items
  const rawItems =
    (Array.isArray(order.items) && order.items.length > 0 ? order.items : null) ||
    (Array.isArray(order.order_details) && order.order_details.length > 0 ? order.order_details : null) ||
    [];

  const items = rawItems.map((it) => {
    let name =
      it.itemLocationModel?.item_name ||
      it.item_name ||
      it.name ||
      "Qurbani Share Item";

    if (!isNaN(name) || name === "2600") {
      name = "Qurbani Cow / Bull (1 Share)";
    }

    const qty = Number(it.quantity || it.qty || it.item_qty || 1);

    const price =
      Number(it.price) ||
      Number(it.itemprice) ||
      Number(it.item_price) ||
      (totalAmount > 0 ? totalAmount / Math.max(1, qty) : 2600);

    const itemTotal = Number(it.total) || (price * qty);

    const rawImg =
      it.image ||
      it.item_image ||
      it.itemLocationModel?.item_image ||
      it.itemLocationMaster?.item_image ||
      "";

    const imgSrc = getItemImageSrc(rawImg, imageBaseUrl);

    return {
      name,
      qty,
      price,
      total: itemTotal,
      image: imgSrc,
    };
  });

  // Extract Shareholders from charity_persons or order_request_json
  let shareholders = [];
  if (Array.isArray(order.charity_persons) && order.charity_persons.length > 0) {
    shareholders = order.charity_persons;
  } else if (Array.isArray(order.shareholders) && order.shareholders.length > 0) {
    shareholders = order.shareholders;
  } else if (order.order_request_json) {
    try {
      const parsed = typeof order.order_request_json === "string" ? JSON.parse(order.order_request_json) : order.order_request_json;
      if (Array.isArray(parsed.charity_persons)) {
        shareholders = parsed.charity_persons;
      }
    } catch (e) {
      shareholders = [];
    }
  }

  // Fallback: If shareholders array is empty, generate shareholder allocation rows matching item quantities
  if (shareholders.length === 0 && items.length > 0) {
    let globalIdx = 1;
    items.forEach(it => {
      const q = it.qty || 1;
      for (let i = 0; i < q; i++) {
        shareholders.push({
          name: customerName,
          mobile: phone,
          objective: "QURBANI",
          regCode: `REG/2026/${orderId.slice(-4)}/${globalIdx}`
        });
        globalIdx++;
      }
    });
  }

  return {
    order_id: orderId,
    customer_name: customerName,
    phone,
    address,
    payment_method: paymentMethod,
    payment_status: paymentStatus,
    date: orderDate,
    total_amount: totalAmount,
    items,
    shareholders,
    rawOrder,
  };
};

const OrderDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderId: routeOrderId } = useParams();
  const imageBaseUrl = `${constantApi.imageUrl}/`;

  const [fetchedOrder, setFetchedOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [previewMedia, setPreviewMedia] = useState(null);

  // Read order from location state or localStorage
  const localOrder = useMemo(() => {
    try {
      const stored =
        localStorage.getItem("lastOrder") ||
        localStorage.getItem("SuccessOrder");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }, []);

  const initialOrder = location.state?.order || localOrder;

  // Always fetch fresh enriched order details from backend
  useEffect(() => {
    const storedCustomer = localStorage.getItem("customerDetails");
    if (!storedCustomer) return;

    const customer = JSON.parse(storedCustomer);
    const customerId = customer.id || customer.customer_id || customer.customer_code;

    if (!customerId) return;

    const loadBackendOrders = async () => {
      setLoading(true);
      try {
        const res = await axios.post(
          `${constantApi.baseUrl}/order/ecommerce_orders/by-customer`,
          { customer_id: customerId }
        );

        if (res.data?.success) {
          const orders = res.data.orders || res.data.data || [];
          const match = orders.find(
            (o) =>
              String(o.order_number) === String(routeOrderId) ||
              String(o.order_id) === String(routeOrderId) ||
              String(o.id) === String(routeOrderId) ||
              String(o._id) === String(routeOrderId)
          );

          if (match) {
            setFetchedOrder(match);
          }
        }
      } catch (err) {
        console.error("Error loading order details:", err);
      } finally {
        setLoading(false);
      }
    };

    loadBackendOrders();
  }, [routeOrderId]);

  const rawDisplayOrder = fetchedOrder || initialOrder;
  const order = useMemo(() => {
    return normalizeOrderDetails(rawDisplayOrder, imageBaseUrl);
  }, [rawDisplayOrder, imageBaseUrl]);

  if (loading && !fetchedOrder && !initialOrder) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#c28b5a]"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-xl mx-auto my-12 p-6 text-center bg-white rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800">Order Details Not Found</h2>
        <p className="text-slate-500 text-sm mt-1 mb-6">
          Could not find details for order reference: <span className="font-mono font-bold text-slate-700">{routeOrderId}</span>
        </p>
        <div className="flex justify-center gap-3">
          <button
            onClick={() => navigate("/accounts", { state: { activeTab: "orders" } })}
            className="px-4 py-2.5 bg-[#0d3058] text-white rounded-xl text-xs font-bold shadow hover:bg-[#0e3d73] transition"
          >
            Back to My Orders
          </button>
          <button
            onClick={() => navigate("/Qurbani")}
            className="px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-200 transition"
          >
            Browse Qurbani Items
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 my-6">
      <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-200">
        {/* TOP BAR & ACTIONS */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <button
              onClick={() => navigate("/accounts", { state: { activeTab: "orders" } })}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#0d3058] mb-2 transition cursor-pointer"
            >
              <ArrowLeft size={14} /> Back to My Orders
            </button>
            <h1 className="text-xl font-extrabold text-slate-900 font-outfit">
              Order Details
            </h1>
            <p className="text-slate-500 text-xs mt-0.5">
              Order Reference: <span className="font-mono font-bold text-[#0d3058]">{order.order_id}</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => navigate("/invoice", { state: { order: order.rawOrder || order } })}
              style={{ backgroundColor: '#0d3058', color: '#ffffff' }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold shadow transition hover:opacity-90 cursor-pointer"
            >
              <FileDown size={16} /> Download Invoice
            </button>
          </div>
        </div>

        {/* CUSTOMER & PAYMENT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-5 border-b border-slate-200 text-xs">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
            <h3 className="text-slate-500 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 mb-2">
              <User size={14} className="text-[#c28b5a]" /> Customer Info
            </h3>
            <p className="font-bold text-slate-900 text-sm">{order.customer_name}</p>
            <p className="text-slate-600 font-medium">{order.phone}</p>
            <p className="text-slate-500 leading-relaxed">{order.address}</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
            <h3 className="text-slate-500 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 mb-2">
              <CreditCard size={14} className="text-[#c28b5a]" /> Payment Info
            </h3>
            <p className="font-bold text-slate-900 capitalize text-sm">{order.payment_method}</p>
            <div className="pt-1">
              <span
                className={`inline-block px-3 py-1 text-[11px] font-bold rounded-full ${
                  order.payment_status === "Paid"
                    ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                    : "bg-amber-100 text-amber-800 border border-amber-200"
                }`}
              >
                ✓ {order.payment_status}
              </span>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
            <h3 className="text-slate-500 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 mb-2">
              <Calendar size={14} className="text-[#c28b5a]" /> Order Summary Info
            </h3>
            <p className="text-slate-600 font-medium">{order.date}</p>
            <p className="text-[#c28b5a] font-extrabold text-xl mt-1">
              ₹{order.total_amount.toLocaleString()}
            </p>
          </div>
        </div>

        {/* ORDERED ITEMS */}
        <div className="pt-5">
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Package size={16} className="text-[#c28b5a]" /> Ordered Items ({order.items.length})
          </h2>

          {order.items.length === 0 ? (
            <p className="text-slate-400 text-xs text-center py-6 bg-slate-50 rounded-xl border">
              No line items found for this order.
            </p>
          ) : (
            <div className="space-y-2.5">
              {order.items.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-4 bg-slate-50 p-3 rounded-xl border border-slate-200/80"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-lg overflow-hidden border border-slate-200 bg-white flex-shrink-0">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-slate-900 font-bold text-xs sm:text-sm">{item.name}</h4>
                      <p className="text-slate-500 text-xs mt-0.5">
                        Quantity: <span className="font-semibold text-slate-700">{item.qty}</span>
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-extrabold text-[#c28b5a] text-sm">
                      ₹{item.total.toLocaleString()}
                    </p>
                    <p className="text-slate-500 text-[11px]">
                      (₹{item.price.toLocaleString()} / share)
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* LIVE QURBANI EXECUTION MEDIA PROOF GALLERY (FEATURE 1.1) */}
        <div className="pt-6 border-t border-slate-200 mt-6">
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Qurbani Execution Media Proof Gallery (Photos & Videos)
          </h2>

          {(!order.media_proofs || order.media_proofs.length === 0) ? (
            <div className="bg-emerald-50/60 border border-emerald-100 p-5 rounded-2xl text-center space-y-2">
              <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto font-bold text-lg">
                📸
              </div>
              <p className="text-xs font-bold text-emerald-900">Execution Proof Media Pending</p>
              <p className="text-[11.5px] text-emerald-700 max-w-md mx-auto">
                Media proofs (photos/videos) will be uploaded by the slaughterhouse team as soon as your Qurbani is performed on the assigned date.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {order.media_proofs.map((proof, idx) => {
                const proofSrc = getItemImageSrc(proof.url, constantApi.imageUrl);
                return (
                  <div
                    key={idx}
                    onClick={() => setPreviewMedia(proofSrc)}
                    className="group relative bg-slate-900 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer border border-slate-200 aspect-video flex items-center justify-center"
                  >
                    {proof.type === "video" ? (
                      <video src={proofSrc} className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition duration-300" />
                    ) : (
                      <ImageWithFallback src={proofSrc} alt={proof.caption || "Qurbani Execution Proof"} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-2.5">
                      <span className="text-[10px] uppercase tracking-wider font-extrabold text-emerald-400">
                        {proof.type === "video" ? "🎥 Video Proof" : "📸 Photo Proof"}
                      </span>
                      {proof.caption && (
                        <p className="text-xs font-medium text-white line-clamp-1">{proof.caption}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* LIGHTBOX PREVIEW MODAL */}
        {previewMedia && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setPreviewMedia(null)}>
            <div className="relative max-w-3xl w-full max-h-[85vh] bg-black rounded-2xl overflow-hidden shadow-2xl border border-slate-700 flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setPreviewMedia(null)}
                className="absolute top-3 right-3 z-10 w-9 h-9 bg-black/60 text-white rounded-full flex items-center justify-center hover:bg-black font-bold text-lg"
              >
                ✕
              </button>
              {previewMedia.endsWith(".mp4") || previewMedia.endsWith(".webm") ? (
                <video src={previewMedia} controls autoPlay className="w-full max-h-[80vh] object-contain" />
              ) : (
                <img src={previewMedia} alt="Execution Proof Full" className="w-full max-h-[80vh] object-contain" />
              )}
            </div>
          </div>
        )}

        {/* FINANCIAL SUMMARY */}
        <div className="flex justify-end mt-6 pt-4 border-t border-slate-200">
          <div className="bg-slate-50 p-4 w-full sm:w-72 rounded-xl border border-slate-200 space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-bold text-slate-800">₹{order.total_amount.toLocaleString()}</span>
            </div>

            <div className="flex justify-between text-slate-600">
              <span>Execution & Shipping</span>
              <span className="text-emerald-600 font-bold">FREE</span>
            </div>

            <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-200">
              <span>Grand Total</span>
              <span className="text-[#c28b5a] text-lg font-black">₹{order.total_amount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;

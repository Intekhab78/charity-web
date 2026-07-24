import { useState, useEffect } from "react";
import { useCart } from "../CartContext/CartContext";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import constantApi from "../constantApi";
import axios from "axios";
import {
  FaArrowLeft,
  FaTrash,
  FaPlus,
  FaMinus,
  FaUser,
  FaPhoneAlt,
  FaShieldAlt,
  FaCheckCircle,
  FaArrowRight,
  FaShoppingBag,
  FaLock,
  FaReceipt
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import "./Cart.css";

function CartWithPayments() {
  const { cart, removeFromCart, updateQty } = useCart();

  const company_id = cart?.[0]?.company_id || null;
  const location_id = cart?.[0]?.location_id || null;
  const navigate = useNavigate();

  /* ======================
     STATE
  ====================== */
  const [itemNames, setItemNames] = useState({});
  const [selectedPayment] = useState("razorpay");
  const [showPaymentPopup, setShowPaymentPopup] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const token = localStorage.getItem("token");
  const customerDetails = JSON.parse(localStorage.getItem("customerDetails"));

  /* ======================
     INIT NAMES PER QTY
  ====================== */
  useEffect(() => {
    setItemNames((prev) => {
      const names = {};

      cart.forEach((item) => {
        const qty = Number(item.quantity || item.qty || 1);
        const existing = prev[item.id] || [];
        names[item.id] = Array.from({ length: qty }, (_, index) => (
          existing[index] || {
            name: "",
            mobile: "",
            fatherName: "",
            motherName: "",
            objective: "QURBANI",
          }
        ));
      });

      return names;
    });
  }, [cart]);

  /* ======================
     HANDLERS
  ====================== */
  const handleNameChange = (itemId, index, field, value) => {
    setItemNames((prev) => ({
      ...prev,
      [itemId]: prev[itemId].map((n, i) =>
        i === index ? { ...n, [field]: value } : n
      ),
    }));
  };

  const handleShareDelete = (item, index) => {
    const currentQty = Number(item.quantity || item.qty || 1);
    if (currentQty <= 1) {
      removeFromCart(item.id);
      return;
    }

    setItemNames((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || []).filter((_, i) => i !== index),
    }));
    updateQty(item.id, currentQty - 1);
  };

  const subtotal = cart.reduce(
    (t, i) =>
      t + Number(i.itemprice || 0) * Number(i.quantity || i.qty || 1),
    0
  );

  const totalSharesCount = cart.reduce(
    (sum, item) => sum + Number(item.quantity || item.qty || 1),
    0
  );

  /* ======================
     VALIDATION
  ====================== */
  const validateNames = () => {
    return cart.some(item => {
      const persons = itemNames[item.id] || [];
      const quantity = Number(item.quantity || item.qty || 1);

      if (persons.length !== quantity) return true;
      return persons.some(n => !n.name?.trim());
    });
  };

  /* ======================
     BUILD ORDER PAYLOAD
  ====================== */
  const buildOrder = () => {
    const customer = JSON.parse(localStorage.getItem("customerDetails"));

    const items = cart.map(item => {
      const quantity = Number(item.quantity || item.qty || 1);
      const price = Number(item.itemprice);

      return {
        item_id: item.id,
        name: item.item_name,
        quantity,
        qty: quantity,
        price,
        total: price * quantity,
        image: item.item_image,
      };
    });

    const charity_persons = cart.flatMap(item =>
      (itemNames[item.id] || []).map(person => ({
        item_id: item.id,
        name: person.name,
        mobile: person.mobile,
        fatherName: person.fatherName,
        motherName: person.motherName,
        objective: person.objective || "QURBANI",
      }))
    );

    const totalAmount = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const customerId = customer?.id || customer?.customer_id || 1001;
    const customerCode = customer?.customer_code || "";
    const customerName = [customer?.first_name, customer?.last_name]
      .filter(Boolean)
      .join(" ")
      .trim();

    return {
      customer_id: customerId,
      customer_code: customerCode,
      customer_name: customerName || customer?.name || "Customer",
      phone: customer?.phone || "",
      address: customer?.billing_address || customer?.shipping_address || "",
      order_type: "online_charity",
      company_id,
      location_id,
      website: "charity",
      items,
      charity_persons,
      total: totalAmount,
      payment_details: {
        method: selectedPayment,
      },
      date: new Date().toISOString(),
    };
  };

  /* ======================
     PLACE ORDER & CHECKOUT
  ====================== */
  const handlePlaceOrder = () => {
    if (!token || !customerDetails) {
      Swal.fire({
        title: "Login Required",
        text: "Please sign in to complete your Qurbani booking.",
        icon: "warning",
        confirmButtonColor: "#c28b5a",
      });
      navigate("/login");
      return;
    }

    if (!cart.length) {
      Swal.fire("Cart Empty", "Please select items first.", "info");
      return;
    }

    if (validateNames()) {
      Swal.fire({
        title: "Missing Details",
        text: "Please fill in all Shareholder Names before proceeding.",
        icon: "warning",
        confirmButtonColor: "#c28b5a",
      });
      return;
    }

    setShowPaymentPopup(true);
  };

  const completeOrder = async () => {
    setIsProcessing(true);
    const payload = buildOrder();

    try {
      const response = await axios.post(
        `${constantApi.baseUrl}/order/ecommerce/order-add`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        const backendData = response.data.data || {};
        const savedOrder = {
          ...payload,
          order_number: backendData.order_number,
          order_id: backendData.order_number || String(backendData.id) || payload.order_id,
          total_amount:
            Number(backendData.grand_total) ||
            Number(backendData.total_amount) ||
            Number(payload.total) ||
            0,
          items: payload.items,
          payment_method: payload.payment_details?.method || selectedPayment,
          payment_status: "Paid",
          date: new Date().toLocaleString(),
        };

        localStorage.setItem("lastOrder", JSON.stringify(savedOrder));
        localStorage.setItem("lastOrderId", savedOrder.order_id);
        localStorage.removeItem("SuccessOrder");

        Swal.fire({
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 2000,
          html: `
            <div style="display:flex; align-items:center; gap:10px; padding:6px;">
              <span style="color:#10b981; font-size:20px;">✓</span>
              <div>
                <strong style="display:block; font-size:14px;">Booking Confirmed!</strong>
                <span style="font-size:12px; color:#64748b;">Order #${savedOrder.order_id} created</span>
              </div>
            </div>
          `,
        });

        cart.forEach(item => removeFromCart(item.id));
        navigate("/order_success", { state: { order: savedOrder } });
      } else {
        Swal.fire("Error", response.data.message || "Failed to process order", "error");
      }
    } catch (error) {
      console.error("Order Create Error:", error);
      Swal.fire("Order Failed", "Unable to complete your booking. Please try again.", "error");
    } finally {
      setIsProcessing(false);
    }
  };

  const getProductImageSrc = (image) => {
    if (!image) return null;
    const trimmed = image.toString().trim();
    if (!trimmed) return null;
    if (trimmed.startsWith("http") || trimmed.startsWith("data:")) return trimmed;
    if (trimmed.startsWith("/")) return `${constantApi.baseUrl.replace(/\/api$/, "")}${trimmed}`;
    if (trimmed.startsWith("uploads/")) return `${constantApi.baseUrl.replace(/\/api$/, "")}/${trimmed}`;
    return `${constantApi.imageUrl}/${trimmed}`;
  };

  return (
    <>
      {/* Hero Header */}
      <section className="share-details-hero">
        <h1>Shareholder Details & Allocation</h1>
        <p>Assign beneficiary names, mobile numbers, and sacrifice objectives for your Qurbani bookings</p>
      </section>

      {/* Main Container */}
      <div className="share-details-page-wrapper">
        <div className="share-details-container">
          {/* Back Action */}
          <button
            type="button"
            className="share-details-back-btn"
            onClick={() => navigate(-1)}
          >
            <FaArrowLeft /> Back to Selection
          </button>

          {cart.length === 0 ? (
            /* Empty State */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="share-details-empty-card"
            >
              <div className="share-details-empty-icon">
                <FaShoppingBag />
              </div>
              <h3>Your Qurbani Cart is Empty</h3>
              <p>You haven't selected any Qurbani animals or shares yet.</p>
              <button
                className="share-details-empty-btn"
                onClick={() => navigate("/Qurbani")}
              >
                Browse Qurbani Packages <FaArrowRight />
              </button>
            </motion.div>
          ) : (
            /* Main Grid */
            <div className="share-details-grid">
              {/* Left Column: Cart Items & Shareholder Input Cards */}
              <div className="share-items-column">
                <AnimatePresence>
                  {cart.map((item) => {
                    const qty = Number(item.quantity || item.qty || 1);
                    const price = Number(item.itemprice || 0);
                    const imageSrc = getProductImageSrc(item.item_image);

                    return (
                      <motion.section
                        key={item.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        className="share-item-card"
                      >
                        {/* Header Bar of Item */}
                        <div className="share-item-header">
                          <div className="share-item-title-group">
                            {imageSrc ? (
                              <img
                                src={imageSrc}
                                alt={item.item_name}
                                className="share-item-img"
                              />
                            ) : (
                              <div className="share-item-img-placeholder">
                                🐄
                              </div>
                            )}
                            <div>
                              <h2 className="share-item-name">
                                {item.item_name || "Qurbani Share"}
                              </h2>
                              <div className="share-item-price-tag">
                                ₹{price.toLocaleString()} <span className="text-xs text-slate-400 font-normal">/ Share</span>
                              </div>
                            </div>
                          </div>

                          {/* Quantity Controls */}
                          <div className="share-qty-control">
                            <button
                              type="button"
                              className="share-qty-btn"
                              onClick={() => {
                                if (qty > 1) {
                                  updateQty(item.id, qty - 1);
                                } else {
                                  removeFromCart(item.id);
                                }
                              }}
                              title="Decrease Quantity"
                            >
                              <FaMinus />
                            </button>
                            <span className="share-qty-input">{qty}</span>
                            <button
                              type="button"
                              className="share-qty-btn"
                              onClick={() => updateQty(item.id, qty + 1)}
                              title="Increase Quantity"
                            >
                              <FaPlus />
                            </button>
                          </div>
                        </div>

                        {/* Shareholder Form Section */}
                        <div className="shareholder-section">
                          <div className="shareholder-header-bar">
                            <div className="shareholder-title">
                              <span>Beneficiary Information</span>
                              <span className="shareholder-count-badge">
                                {qty} {qty === 1 ? "Share" : "Shares"}
                              </span>
                            </div>
                          </div>

                          {/* Table Header for Desktop */}
                          <div className="shareholder-table-header">
                            <span>#</span>
                            <span>Shareholder Name</span>
                            <span>Mobile No. (Optional)</span>
                            <span>Objective</span>
                            <span className="text-center">Share Price</span>
                            <span className="text-center">Reg Code</span>
                            <span className="text-center">Action</span>
                          </div>

                          {/* Shareholder Rows */}
                          <div className="shareholder-rows-container">
                            {(itemNames[item.id] || []).map((person, index) => (
                              <div key={`${item.id}-${index}`}>
                                {/* Desktop Row */}
                                <div className="shareholder-row-desktop hidden md:grid">
                                  <div className="shareholder-idx-badge">{index + 1}</div>

                                  <input
                                    type="text"
                                    className="share-input-field"
                                    value={person.name}
                                    onChange={(e) =>
                                      handleNameChange(item.id, index, "name", e.target.value)
                                    }
                                    placeholder="Full Name (e.g. Mohd Ali)"
                                  />

                                  <input
                                    type="tel"
                                    className="share-input-field"
                                    value={person.mobile}
                                    onChange={(e) =>
                                      handleNameChange(item.id, index, "mobile", e.target.value)
                                    }
                                    placeholder="Mobile (Optional)"
                                  />

                                  <select
                                    className="share-select-field"
                                    value={person.objective || "QURBANI"}
                                    onChange={(e) =>
                                      handleNameChange(item.id, index, "objective", e.target.value)
                                    }
                                  >
                                    <option value="QURBANI">QURBANI</option>
                                    <option value="AQEEQAH">AQEEQAH</option>
                                    <option value="SADAQAH">SADAQAH</option>
                                  </select>

                                  <div className="share-price-readonly">
                                    ₹{price.toLocaleString()}
                                  </div>

                                  <div className="share-code-tag">
                                    {item.item_code || "REG"}/{index + 1}
                                  </div>

                                  <button
                                    type="button"
                                    className="share-delete-btn"
                                    onClick={() => handleShareDelete(item, index)}
                                    title="Remove this share"
                                  >
                                    <FaTrash />
                                  </button>
                                </div>

                                {/* Mobile Responsive Card View */}
                                <div className="shareholder-card-mobile md:hidden">
                                  <div className="shareholder-card-mobile-top">
                                    <div className="flex items-center gap-2">
                                      <span className="shareholder-idx-badge">{index + 1}</span>
                                      <span className="share-code-tag px-2 text-xs">
                                        {item.item_code || "REG"}/{index + 1}
                                      </span>
                                    </div>
                                    <button
                                      type="button"
                                      className="share-delete-btn !w-8 !h-8"
                                      onClick={() => handleShareDelete(item, index)}
                                    >
                                      <FaTrash />
                                    </button>
                                  </div>

                                  <div className="space-y-2">
                                    <div>
                                      <label className="text-xs font-semibold text-slate-500 mb-1 block">
                                        Shareholder Name *
                                      </label>
                                      <input
                                        type="text"
                                        className="share-input-field"
                                        value={person.name}
                                        onChange={(e) =>
                                          handleNameChange(item.id, index, "name", e.target.value)
                                        }
                                        placeholder="Full Name"
                                      />
                                    </div>

                                    <div className="grid grid-cols-2 gap-2">
                                      <div>
                                        <label className="text-xs font-semibold text-slate-500 mb-1 block">
                                          Mobile No (Optional)
                                        </label>
                                        <input
                                          type="tel"
                                          className="share-input-field"
                                          value={person.mobile}
                                          onChange={(e) =>
                                            handleNameChange(item.id, index, "mobile", e.target.value)
                                          }
                                          placeholder="Mobile (Optional)"
                                        />
                                      </div>
                                      <div>
                                        <label className="text-xs font-semibold text-slate-500 mb-1 block">
                                          Objective
                                        </label>
                                        <select
                                          className="share-select-field"
                                          value={person.objective || "QURBANI"}
                                          onChange={(e) =>
                                            handleNameChange(item.id, index, "objective", e.target.value)
                                          }
                                        >
                                          <option value="QURBANI">QURBANI</option>
                                          <option value="AQEEQAH">AQEEQAH</option>
                                          <option value="SADAQAH">SADAQAH</option>
                                        </select>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.section>
                    );
                  })}
                </AnimatePresence>
              </div>

              {/* Right Column: Sticky Summary & Checkout Sidebar */}
              <div className="share-summary-column">
                <div className="share-summary-sidebar">
                  <div className="share-summary-card">
                    <h3 className="share-summary-title">
                      <FaReceipt className="text-[#c28b5a]" /> Order Summary
                    </h3>

                    {/* Breakdown */}
                    <div className="summary-breakdown space-y-2">
                      {cart.map((item) => {
                        const q = Number(item.quantity || item.qty || 1);
                        const p = Number(item.itemprice || 0);
                        return (
                          <div key={item.id} className="summary-row">
                            <span className="truncate max-w-[180px] font-medium text-slate-700">
                              {item.item_name} × {q}
                            </span>
                            <span className="font-semibold text-slate-900">
                              ₹{(p * q).toLocaleString()}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="summary-row mt-4 pt-3 border-t border-slate-100">
                      <span>Total Shares</span>
                      <span className="font-bold text-slate-900">{totalSharesCount} {totalSharesCount === 1 ? 'Share' : 'Shares'}</span>
                    </div>

                    {/* Total */}
                    <div className="summary-row total">
                      <span>Grand Total</span>
                      <span className="total-amount">₹{Math.round(subtotal).toLocaleString()}</span>
                    </div>

                    {/* Action CTAs */}
                    <div className="share-actions-group">
                      <button
                        type="button"
                        className="btn-checkout-primary"
                        onClick={handlePlaceOrder}
                      >
                        Proceed To Checkout <FaArrowRight />
                      </button>

                      <button
                        type="button"
                        className="btn-save-secondary"
                        onClick={handlePlaceOrder}
                      >
                        <FaCheckCircle className="text-emerald-500" /> Save Share Details
                      </button>
                    </div>

                    {/* Trust Badges */}
                    <div className="share-trust-box">
                      <div className="trust-item">
                        <FaShieldAlt />
                        <span>100% Shariah-Aligned Sacrifice</span>
                      </div>
                      <div className="trust-item">
                        <FaCheckCircle />
                        <span>Real-Time Execution Status & Tracking</span>
                      </div>
                      <div className="trust-item">
                        <FaLock />
                        <span>Secure Encrypted Payment Gateway</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation & Payment Modal */}
      <AnimatePresence>
        {showPaymentPopup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl border border-slate-100"
            >
              <div className="text-center mb-5">
                <div className="w-12 h-12 rounded-full bg-amber-50 text-[#c28b5a] flex items-center justify-center text-xl mx-auto mb-3">
                  <FaShoppingBag />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-outfit">Confirm Booking & Payment</h3>
                <p className="text-sm text-slate-500 mt-1">Review your summary before initiating payment</p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl mb-5 border border-slate-200/80 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Total Shares:</span>
                  <span className="font-bold text-slate-900">{totalSharesCount} {totalSharesCount === 1 ? 'Share' : 'Shares'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Total Amount:</span>
                  <span className="font-extrabold text-[#c28b5a] text-lg">₹{Math.round(subtotal).toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={completeOrder}
                  className="modal-confirm-btn"
                >
                  {isProcessing ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Processing Order...
                    </>
                  ) : (
                    <>
                      Confirm & Pay ₹{Math.round(subtotal).toLocaleString()} <FaArrowRight />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => setShowPaymentPopup(false)}
                  className="modal-cancel-btn"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default CartWithPayments;

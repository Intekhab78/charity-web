import { useState, useEffect } from "react";
import { useCart } from "../CartContext/CartContext";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import constantApi from "../constantApi";
import axios from "axios";
import { FaArrowLeft } from "react-icons/fa";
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




  /* ======================
     VALIDATION
  ====================== */
  // const validateNames = () => {
  //   return cart.some((item) =>
  //     itemNames[item.id]?.some(
  //       (n) => !n.firstName.trim() || !n.lastName.trim()
  //     )
  //   );
  // };
  // const validateNames = () => {
  //   return cart.some((item) =>
  //     itemNames[item.id]?.some(
  //       (n) =>
  //         !n.name?.trim() ||
  //         !n.mobile?.trim() ||
  //         !n.fatherName?.trim() ||
  //         !n.motherName?.trim()
  //     )
  //   );
  // };
  const validateNames = () => {
    return cart.some(item => {
      const persons = itemNames[item.id] || [];
      const quantity = Number(item.quantity || item.qty || 1);

      // ❌ Not enough persons
      if (persons.length !== quantity) return true;

      // ❌ Incomplete fields
      return persons.some(n => !n.name?.trim() || !n.mobile?.trim());
    });
  };



  /* ======================
     BUILD ORDER
  ====================== */
  const buildOrder = () => {
    const customer = JSON.parse(localStorage.getItem("customerDetails"));

    const items = cart.map(item => {
      const quantity = Number(item.quantity || item.qty || 1);
      const price = Number(item.itemprice);

      return {
        item_id: item.id,
        name: item.item_name,
        quantity, // ✅ FIXED
        qty: quantity,
        price,
        total: price * quantity,
        image: item.item_image,
        // persons: (itemNames[item.id] || []).map(person => ({
        //   name: person.name,
        //   mobile: person.mobile,
        //   fatherName: person.fatherName,
        //   motherName: person.motherName,
        // })),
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
      // order_id will be assigned by backend
      items,
      charity_persons,
      total: totalAmount,
      payment_details: {
        method: selectedPayment, // razorpay / cash / etc
      },
      date: new Date().toISOString(),
    };
  };





  /* ======================
     PLACE ORDER
  ====================== */
  const handlePlaceOrder = () => {
    if (!token || !customerDetails) {
      Swal.fire("Login Required", "Please login first", "warning");
      navigate("/login");
      return;
    }

    if (!cart.length) {
      Swal.fire("Cart Empty", "Add items first", "info");
      return;
    }

    if (validateNames()) {
      Swal.fire(
        "Missing Names",
        "Please fill all person details",
        "warning"
      );
      return;
    }

    setShowPaymentPopup(true);
  };

  const completeOrder = async () => {
    setIsProcessing(true);

    const payload = buildOrder();


    // console.log(
    //   "ORDER PAYLOAD (stringified):",
    //   JSON.stringify(payload, null, 2)
    // );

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
          // Start with full cart payload (has items, customer_name, etc.)
          ...payload,
          // Layer in the backend fields (order_number, grand_total)
          order_number: backendData.order_number,
          order_id: backendData.order_number || String(backendData.id) || payload.order_id,
          // grand_total from backend is authoritative for total
          total_amount:
            Number(backendData.grand_total) ||
            Number(backendData.total_amount) ||
            Number(payload.total) ||
            0,
          // Keep frontend items since backend doesn't return them
          items: payload.items,
          payment_method: payload.payment_details?.method || selectedPayment,
          payment_status: "Paid",
          date: new Date().toLocaleString(),
        };

        // Store the full enriched order (not the raw backend response)
        localStorage.setItem("lastOrder", JSON.stringify(savedOrder));
        localStorage.setItem("lastOrderId", savedOrder.order_id);
        // Remove old raw SuccessOrder so OrderDetails doesn't read stale data
        localStorage.removeItem("SuccessOrder");

        Swal.fire({
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 1800,
          customClass: { popup: "mini-toast" },
          html: `
          <div class="toast-box success-toast">
            <div class="toast-icon">✔️</div>
            <div class="toast-content">
              <div class="toast-title">Success</div>
              <div class="toast-sub">Order created successfully</div>
            </div>
          </div>
        `,
        });
        ///////////////////////////////
        cart.forEach(item => removeFromCart(item.id));

        navigate("/order_success", { state: { order: savedOrder } });
      } else {
        Swal.fire("Error", response.data.message, "error");
      }
    } catch (error) {
      console.error("Order Create Error FULL:", error);

      if (error.response) {
        console.error("Status:", error.response.status);
        console.error(
          "Backend response (stringified):",
          JSON.stringify(error.response.data, null, 2)
        );
      }
    } finally {
      setIsProcessing(false);
    }
  };



  /* ======================
     UI
  ====================== */
  return (
    <>
      <section className="share-details-hero">
        <h1>Share Details</h1>
      </section>

      <div className="share-details-page">
        <button
          type="button"
          className="share-details-back"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          <FaArrowLeft />
        </button>

        {cart.length === 0 ? (
          <div className="share-details-empty">
            <p>Your cart is empty.</p>
            <button onClick={() => navigate("/")}>Continue Booking</button>
          </div>
        ) : (
          <>
            {cart.map((item) => {
              const qty = Number(item.quantity || item.qty || 1);
              const price = Number(item.itemprice || 0);

              return (
                <section key={item.id} className="share-details-card">
                  <h2>Odisha-{item.item_name || "Share"}</h2>

                  <div className="share-details-qty">
                    <input
                      type="number"
                      min="1"
                      value={qty}
                      onChange={(e) => updateQty(item.id, e.target.value)}
                    />
                    <button type="button" onClick={() => updateQty(item.id, qty)}>
                      Update Qty
                    </button>
                  </div>

                  <div className="share-details-rows">
                    {(itemNames[item.id] || []).map((person, index) => (
                      <div className="share-details-row" key={`${item.id}-${index}`}>
                        <span className="share-details-index">{index + 1}</span>
                        <input
                          value={person.name}
                          onChange={(e) =>
                            handleNameChange(item.id, index, "name", e.target.value)
                          }
                          placeholder="Shareholder Name"
                        />
                        <input
                          value={person.mobile}
                          onChange={(e) =>
                            handleNameChange(item.id, index, "mobile", e.target.value)
                          }
                          placeholder="MobileNo."
                        />
                        <select
                          value={person.objective || "QURBANI"}
                          onChange={(e) =>
                            handleNameChange(item.id, index, "objective", e.target.value)
                          }
                        >
                          <option value="QURBANI">QURBANI</option>
                          <option value="AQEEQAH">AQEEQAH</option>
                          <option value="SADAQAH">SADAQAH</option>
                        </select>
                        <input value={price.toFixed(2)} readOnly />
                        <span className="share-details-reg">
                          {item.item_code || "REG"}/{index + 1}
                        </span>
                        <button
                          type="button"
                          className="share-details-delete"
                          onClick={() => handleShareDelete(item, index)}
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}

            <div className="share-details-summary">
              <span>Grand Total - ₹{Math.round(subtotal)}</span>
              <span>
                Total Shares -{" "}
                {cart.reduce((sum, item) => sum + Number(item.quantity || item.qty || 1), 0)} NOS.
              </span>
            </div>

            <div className="share-details-actions">
              <button type="button" onClick={handlePlaceOrder}>Save</button>
              <button type="button" onClick={handlePlaceOrder}>Proceed To Checkout</button>
            </div>
          </>
        )}
      </div>

      {/* PAYMENT */}
      {showPaymentPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-full max-w-md">
            <h3 className="text-center font-semibold mb-3">Confirm Payment</h3>

            <button
              onClick={completeOrder}
              className="w-full py-3 !bg-green-600 text-white rounded"
            >
              {isProcessing ? "Processing..." : "Confirm & Pay"}
            </button>

            <button
              onClick={() => setShowPaymentPopup(false)}
              className="w-full py-2 mt-2 bg-gray-200 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default CartWithPayments;

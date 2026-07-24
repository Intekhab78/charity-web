import React, { useMemo, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Printer, Share2, ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";

const numberToWords = (num) => {
  if (!num || isNaN(num)) return "Zero Rupees Only";
  const amount = Math.round(Number(num));
  if (amount === 0) return "Zero Rupees Only";

  const a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  const inWords = (n) => {
    if (n < 20) return a[n];
    const digit = n % 10;
    if (n < 100) return b[Math.floor(n / 10)] + (digit ? '-' + a[digit] : ' ');
    if (n < 1000) return a[Math.floor(n / 100)] + 'Hundred ' + (n % 100 ? inWords(n % 100) : '');
    if (n < 100000) return inWords(Math.floor(n / 1000)) + 'Thousand ' + (n % 1000 ? inWords(n % 1000) : '');
    if (n < 10000000) return inWords(Math.floor(n / 100000)) + 'Lakh ' + (n % 100000 ? inWords(n % 100000) : '');
    return inWords(Math.floor(n / 10000000)) + 'Crore ' + (n % 10000000 ? inWords(n % 10000000) : '');
  };

  return `${inWords(amount).trim()} Rupees Only`;
};

export default function InvoicePage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const printRef = useRef();

  // Normalize order payload safely from state or localStorage fallback
  const order = useMemo(() => {
    const rawOrder =
      state?.order ||
      (() => {
        try {
          const stored =
            localStorage.getItem("lastOrder") ||
            localStorage.getItem("SuccessOrder");
          return stored ? JSON.parse(stored) : null;
        } catch {
          return null;
        }
      })();

    if (!rawOrder) return null;

    const orderId =
      rawOrder.order_id ||
      rawOrder.order_number ||
      rawOrder.id ||
      localStorage.getItem("lastOrderId") ||
      "INV-" + Date.now().toString().slice(-6);

    const customerName =
      rawOrder.customer_name ||
      [rawOrder.customer_details?.first_name, rawOrder.customer_details?.last_name]
        .filter(Boolean)
        .join(" ")
        .trim() ||
      rawOrder.customer_details?.trn_name ||
      "Mohit Maurya";

    const phone =
      rawOrder.phone ||
      rawOrder.customer_phone ||
      rawOrder.customer_details?.customer_phone ||
      rawOrder.customer_details?.phone ||
      "N/A";

    const address =
      rawOrder.address ||
      rawOrder.billing_address ||
      rawOrder.shipping_address ||
      rawOrder.customer_details?.customer_address_1 ||
      "India";

    const totalAmount =
      Number(rawOrder.total_amount) ||
      Number(rawOrder.grand_total) ||
      Number(rawOrder.total) ||
      0;

    const rawItems =
      (Array.isArray(rawOrder.items) && rawOrder.items.length > 0
        ? rawOrder.items
        : null) ||
      (Array.isArray(rawOrder.order_details) && rawOrder.order_details.length > 0
        ? rawOrder.order_details
        : null) ||
      [];

    const items = rawItems.map((it) => {
      let name =
        it.itemLocationModel?.item_name ||
        it.item_name ||
        it.name ||
        "Qurbani Share Item";

      // If name is purely numeric or code like "2600"
      if (!isNaN(name) || name === "2600") {
        name = "Qurbani Cow / Bull (1 Share)";
      }

      const qty = Number(it.quantity || it.qty || it.item_qty || 1);
      const price =
        Number(it.price) ||
        Number(it.itemprice) ||
        Number(it.item_price) ||
        (totalAmount > 0 ? totalAmount / Math.max(1, qty) : 2600);
      const total = Number(it.total) || price * qty;

      return { name, qty, price, total };
    });

    // Extract Shareholders with Fallback
    let shareholders = [];
    if (Array.isArray(rawOrder.charity_persons) && rawOrder.charity_persons.length > 0) {
      shareholders = rawOrder.charity_persons;
    } else if (Array.isArray(rawOrder.shareholders) && rawOrder.shareholders.length > 0) {
      shareholders = rawOrder.shareholders;
    } else if (rawOrder.order_request_json) {
      try {
        const parsed = typeof rawOrder.order_request_json === "string" ? JSON.parse(rawOrder.order_request_json) : rawOrder.order_request_json;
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
      total_amount: totalAmount,
      items,
      shareholders,
      date:
        rawOrder.date ||
        (rawOrder.order_date
          ? new Date(rawOrder.order_date).toLocaleDateString()
          : new Date().toLocaleDateString()),
    };
  }, [state]);

  if (!order) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 text-center bg-white rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 font-outfit">No Order Selected</h2>
        <p className="text-slate-500 text-xs mt-1 mb-6">
          Please select an order from your dashboard to view or download its invoice.
        </p>
        <button
          onClick={() => navigate("/accounts", { state: { activeTab: "orders" } })}
          style={{ backgroundColor: "#0d3058", color: "#ffffff" }}
          className="px-5 py-2.5 rounded-xl text-xs font-bold shadow hover:opacity-90 transition cursor-pointer"
        >
          Go to My Orders
        </button>
      </div>
    );
  }

  // Print Invoice
  const handlePrint = () => {
    window.print();
  };

  // WhatsApp Share
  const handleWhatsAppShare = () => {
    const message = `Order Invoice: ${order.order_id}%0AAmount Paid: ₹${order.total_amount.toLocaleString()}%0AThank you for booking with us.`;
    window.open(`https://wa.me/?text=${message}`, "_blank");
  };

  return (
    <div className="share-invoice-page-bg min-h-screen bg-slate-100 py-8 px-4 sm:px-6">
      {/* SCREEN ACTIONS BAR (Hidden when printing) */}
      <div className="no-print max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3 mb-6 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-[#0d3058] transition cursor-pointer"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            style={{ backgroundColor: "#0d3058", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold shadow hover:opacity-90 transition cursor-pointer"
          >
            <Printer size={16} /> Print / Save PDF
          </button>

          <button
            onClick={handleWhatsAppShare}
            style={{ backgroundColor: "#10b981", color: "#ffffff" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold shadow hover:opacity-90 transition cursor-pointer"
          >
            <Share2 size={16} /> Share WhatsApp
          </button>
        </div>
      </div>

      {/* PRINTABLE INVOICE CONTAINER */}
      <div
        ref={printRef}
        className="printable-invoice-container max-w-4xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden border border-slate-200 text-slate-800"
        style={{ borderTop: "6px solid #c28b5a" }}
      >
        {/* INVOICE BRAND HEADER */}
        <div className="p-6 sm:p-8 bg-gradient-to-b from-slate-50 to-white border-b border-slate-200">
          <div className="flex flex-wrap justify-between items-start gap-4">
            {/* BRAND LOGO & COMPANY ADDRESS */}
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <div style={{ backgroundColor: "#0d3058" }} className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow">
                  Q
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#0d3058] tracking-tight font-outfit uppercase">
                    CHARITY QURBANI PORTAL
                  </h1>
                  <p className="text-[11px] font-semibold text-[#c28b5a] tracking-wide">
                    Official Shariah-Compliant Sacrifice Receipt
                  </p>
                </div>
              </div>
              <div className="pt-2 text-xs text-slate-500 space-y-0.5">
                <p>Lucknow, Uttar Pradesh, India - 226001</p>
                <p>Helpline: +91 98765 43210 | Email: support@charityportal.org</p>
                <p className="text-[11px] text-slate-400">Registered Charity Trust No: TRUST/2026/80G</p>
              </div>
            </div>

            {/* INVOICE REFERENCE & STATUS BADGE */}
            <div className="text-left sm:text-right space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold rounded-full shadow-sm">
                <CheckCircle2 size={14} className="text-emerald-600" />
                <span>PAYMENT CONFIRMED</span>
              </div>
              <div className="text-xs text-slate-600 font-medium">
                <p>Invoice Date: <span className="font-bold text-slate-900">{order.date}</span></p>
                <p>Order Ref #: <span className="font-mono font-bold text-[#0d3058]">{order.order_id}</span></p>
                <p>Payment Mode: <span className="font-semibold text-slate-800">Online Gateway / Card</span></p>
              </div>
            </div>
          </div>
        </div>

        {/* CUSTOMER & SACRIFICE LOCATION GRID - ALWAYS 1 ROW SIDE-BY-SIDE */}
        <div className="p-6 sm:p-8 grid grid-cols-2 gap-4 border-b border-slate-200">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              Billed To (Customer Details):
            </h3>
            <p className="font-extrabold text-slate-900 text-sm sm:text-base">{order.customer_name}</p>
            <p className="text-xs text-slate-600 font-medium mt-1">Phone: {order.phone}</p>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Address: {order.address}
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              Fulfillment & Execution Info:
            </h3>
            <p className="font-bold text-slate-900 text-xs">Sacrifice Status: <span className="text-emerald-700 font-extrabold">Allocated & Scheduled</span></p>
            <p className="text-xs text-slate-600 mt-1">Location: Central Qurbani Yard / Farm #30</p>
            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1 text-emerald-700 font-semibold">
              <ShieldCheck size={14} /> 100% Shariah Compliant Process Guarantee
            </p>
          </div>
        </div>

        {/* ITEMIZED TABLE */}
        <div className="p-6 sm:p-8">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
            Itemized Sacrifice Details:
          </h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead style={{ backgroundColor: "#0d3058" }} className="text-white font-bold uppercase text-[11px]">
                <tr>
                  <th className="p-3.5 w-12 text-center">#</th>
                  <th className="p-3.5">Item & Objective Description</th>
                  <th className="p-3.5 text-center w-20">Qty</th>
                  <th className="p-3.5 text-right w-36">Price / Share</th>
                  <th className="p-3.5 text-right w-36">Total Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {order.items.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="p-4 text-center text-slate-400">
                      Qurbani Share Booking
                    </td>
                  </tr>
                ) : (
                  order.items.map((item, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="p-3.5 text-center font-bold text-slate-400">{i + 1}</td>
                      <td className="p-3.5 font-bold text-slate-900">{item.name}</td>
                      <td className="p-3.5 text-center font-bold text-slate-700 bg-slate-50/50">{item.qty}</td>
                      <td className="p-3.5 text-right font-medium text-slate-600">₹{item.price.toLocaleString()}</td>
                      <td className="p-3.5 text-right font-extrabold text-slate-900">₹{item.total.toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* SHAREHOLDERS SUB-TABLE IF PRESENT */}
          {order.shareholders && order.shareholders.length > 0 && (
            <div className="mt-6">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                Beneficiary / Shareholder Details:
              </h4>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-slate-100 text-slate-700 font-bold uppercase">
                    <tr>
                      <th className="p-2.5 w-10">#</th>
                      <th className="p-2.5">Name</th>
                      <th className="p-2.5">Mobile</th>
                      <th className="p-2.5">Objective</th>
                      <th className="p-2.5 text-center">Reg Code</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {order.shareholders.map((sh, idx) => (
                      <tr key={idx}>
                        <td className="p-2.5 font-bold text-slate-400">{idx + 1}</td>
                        <td className="p-2.5 font-semibold text-slate-800">{sh.name || "—"}</td>
                        <td className="p-2.5 text-slate-600">{sh.mobile || "—"}</td>
                        <td className="p-2.5 font-bold text-emerald-700">{sh.objective || "QURBANI"}</td>
                        <td className="p-2.5 text-center font-mono font-bold text-[#0d3058]">{sh.regCode || `REG/${idx + 1}`}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* FINANCIAL TOTALS & AMOUNT IN WORDS SECTION - ALWAYS 1 ROW SIDE-BY-SIDE */}
          <div className="grid grid-cols-2 gap-4 items-start mt-6 pt-4 border-t border-slate-200">
            {/* LEFT SIDE: AMOUNT IN WORDS ONLY */}
            <div className="pt-2">
              <p className="font-extrabold text-slate-900 text-sm capitalize">
                {numberToWords(order.total_amount)}
              </p>
            </div>

            {/* RIGHT SIDE: FINANCIAL SUMMARY BOX */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs w-full">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal Amount:</span>
                <span className="font-bold text-slate-900">₹{order.total_amount.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>Execution & Transport:</span>
                <span className="text-emerald-700 font-bold">₹0.00 (Free)</span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>GST / Tax Exemption:</span>
                <span className="text-slate-500 font-medium">Sec 80G Exempt</span>
              </div>

              <div
                style={{ backgroundColor: "#0d3058", color: "#ffffff" }}
                className="flex justify-between items-center text-sm font-extrabold p-3 rounded-lg mt-2 shadow-sm"
              >
                <span>Grand Total Paid:</span>
                <span className="text-[#fde68a] text-lg font-black">
                  ₹{order.total_amount.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* FOOTER & STAMP */}
          <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="space-y-0.5">
              <p className="font-bold text-slate-800 text-xs">Charity Administration Seal</p>
              <p className="text-slate-500 text-[11px]">Computer generated tax-exempt receipt.</p>
              <p className="text-emerald-700 font-semibold text-[11px]">Jazakallah Khair for your trust!</p>
            </div>

            <div className="text-right">
              <div className="inline-block border-b-2 border-slate-400 pb-1 w-44 text-center font-serif italic text-slate-700 font-bold text-sm">
                Qurbani Admin
              </div>
              <p className="text-[11px] font-bold text-slate-500 mt-1">Authorized Signatory</p>
            </div>
          </div>
        </div>
      </div>

      {/* PRINT MEDIA STYLES */}
      <style>{`
        @media print {
          /* Hide non-printable elements */
          body * {
            visibility: hidden !important;
          }
          .no-print, nav, footer, header {
            display: none !important;
          }
          /* Show printable invoice container */
          .printable-invoice-container, .printable-invoice-container * {
            visibility: visible !important;
          }
          .printable-invoice-container {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 15px !important;
            box-shadow: none !important;
            border: none !important;
            border-top: 6px solid #c28b5a !important;
          }
          .share-invoice-page-bg {
            background: white !important;
            padding: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}

import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import constantApi from "../constantApi";
import ShippingAddresses from "../components/ShippingAddresses";
import Swal from "sweetalert2";
import { useCart } from "../CartContext/CartContext";
import { CheckCircle, Clock, Truck, Package, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import ProfileSection from "../components/ProfileSection";
import OrdersSection from "../components/OrdersSection";
import PasswordModal from "../components/UpdatePasswordSection";

function Accounts() {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [activeSection, setActiveSection] = useState("profile");
  const [customerOrders, setCustomerOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState(null);
  const imageBaseUrl = `${constantApi.imageUrl}/`;
  const location = useLocation();

  const [isEditing, setIsEditing] = useState(false);
  const [profileForm, setProfileForm] = useState({});

  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    if (location.state?.activeTab) {
      setActiveSection(location.state.activeTab);
    }

    if (location.state?.order) {
      console.log("Selected Order:", location.state.order);
      // You can scroll to order or highlight it
    }
  }, [location.state]);
  // ---------------- LOAD CUSTOMER DATA ----------------
  useEffect(() => {
    const storedCustomer = localStorage.getItem("customerDetails");
    const token = localStorage.getItem("token");

    if (!storedCustomer || !token) {
      navigate("/login");
      return;
    }

    const customerJSON = JSON.parse(storedCustomer);
    setCustomer(customerJSON);

    const customerId = customerJSON.id || customerJSON.customer_id;

    fetchShippingAddresses(customerId);
    // fetchCustomerOrders(customerId);
    fetchCustomerDetails(customerId);
  }, []);
  // ---------------- FETCH API FUNCTIONS ----------------
  const fetchShippingAddresses = async (customerId) => {
    try {
      const res = await axios.get(
        `${constantApi.baseUrl}/shipping_address/list/${customerId}`
      );
      setAddresses(res.data.status ? res.data.data : []);
    } catch (err) {
      console.error("Error loading addresses:", err);
      setAddresses([]);
    }
  };
  // const [customer, setCustomer] = useState(null);
  const [loadingCustomer, setLoadingCustomer] = useState(true);
  const fetchCustomerDetails = async (customerId) => {
    try {
      const res = await axios.post(`${constantApi.baseUrl}/customer/list`, {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const customers = res.data?.customers || res.data?.data || [];

      if (res.data?.success && customers.length > 0) {
        // Filter the array by customerId
        const currentCustomer = customers.find(
          (c) => Number(c.id) === Number(customerId)
        );
        setCustomer((prev) => currentCustomer || prev);
      } else {
        console.error("Unexpected API response:", res.data);
      }
    } catch (err) {
      console.error("Error fetching customer details:", err);
    } finally {
      setLoadingCustomer(false);
    }
  };
  console.log("customer---------", customer?.customer_code);
  // ---------------- FETCH CUSTOMER ORDERS ----------------
  const fetchCustomerOrders = async () => {
    setOrdersLoading(true);
    setOrdersError(null);

    try {
      const res = await axios.post(
        `${constantApi.baseUrl}/order/ecommerce_orders/by-customer`,
        {
          customer_id: customer?.id || customer?.customer_id || customer?.customer_code,
          // page: 1,
          // pageSize: 1000,
        }
      );
      console.log("filteredOrders--------------", res.data);

      if (res.data?.success) {
        setCustomerOrders(res.data?.orders || res.data?.data || []);
      } else {
        setCustomerOrders([]);
      }
    } catch (err) {
      console.error("Error fetching orders:", err);
      setOrdersError("Failed to load orders");
      setCustomerOrders([]);
    } finally {
      setOrdersLoading(false);
    }
  };
  useEffect(() => {
    if (!customer?.customer_code) return;

    fetchCustomerOrders();
  }, [customer?.customer_code]);

  // ---------------- PASSWORD UPDATE ----------------
  // State
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  // const [paymentMethods, setPaymentMethods] = useState([]);
  const [paymentMethods, setPaymentMethods] = useState([{}]);
  // Handle password update
  const handlePasswordUpdate = async () => {
    if (!newPassword || !confirmPassword) {
      setMessage("Please fill all fields");
      return;
    }
    if (newPassword !== confirmPassword) {
      setMessage("New password and confirm password do not match");
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const response = await axios.post(
        `${constantApi.baseUrl}/customer/customer_pass_update`,
        {
          loginId: customer.email,
          password: newPassword,
        }
      );

      const data = response.data ?? {};
      const statusOk =
        data.success === true ||
        data.success === "true" ||
        data.status === true ||
        data.status === "true";

      const fallbackOk =
        (response.status === 200 || response.status === 201) &&
        typeof data.message === "string" &&
        /success|updated|changed/i.test(data.message);

      if (statusOk || fallbackOk) {
        setShowPasswordModal(false);
        setNewPassword("");
        setConfirmPassword("");
        setLoading(false);

        await Swal.fire({
          icon: "success",
          text: "Your password has been changed successfully.",
          toast: true, // 🔹 enable toast mode
          position: "top-end", // 🔹 top-right corner
          showConfirmButton: false,
          timer: 1000, // 🔹 auto close after 2 seconds
          timerProgressBar: true, // 🔹 optional: shows a progress bar
        });

        return;
      }

      setMessage(data.message || data.error || "Failed to update password");
    } catch (error) {
      console.error("Password update error:", error);
      const serverMsg =
        error?.response?.data?.message || error?.response?.data?.error;
      setMessage(serverMsg || "Something went wrong while updating password");
    } finally {
      setLoading(false);
    }
  };
  const BounceLoader = () => {
    return (
      <div className="fixed inset-0 flex justify-center items-center bg-white/70 backdrop-blur-sm z-50">
        <div className="flex space-x-3">
          <div className="w-4 h-4 bg-blue-600 rounded-full animate-bounce"></div>
          <div className="w-4 h-4 bg-blue-600 rounded-full animate-bounce [animation-delay:0.2s]"></div>
          <div className="w-4 h-4 bg-blue-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
        </div>
      </div>
    );
  };
  const getBestDiscount = (priceItems) => {
    if (!Array.isArray(priceItems) || priceItems.length === 0) return null;
    const today = new Date();

    const validItems = priceItems.filter((item) => {
      if (!item || item.status !== "active") return false;

      const itemStart = item.start_date ? new Date(item.start_date) : null;
      const itemEnd = item.end_date ? new Date(item.end_date) : null;

      const plStart = item.priceList?.start_date
        ? new Date(item.priceList.start_date)
        : null;

      const plEnd = item.priceList?.end_date
        ? new Date(item.priceList.end_date)
        : null;

      const start = itemStart || plStart;
      const end = itemEnd || plEnd;

      if (start && today < start) return false;
      if (end && today > end) return false;

      if (!item.list_price) return false;

      return true;
    });

    if (validItems.length === 0) return null;

    const best = validItems.reduce((prev, curr) => {
      const prevPrice = parseFloat(prev.list_price || Infinity);
      const currPrice = parseFloat(curr.list_price || Infinity);
      return currPrice < prevPrice ? curr : prev;
    });

    const parsed = parseFloat(best.list_price);
    return Number.isFinite(parsed) ? parsed : null;
  };
  const handleAddToCart = (item) => {
    let price = parseFloat(item?.item_price || item?.price || 0);
    let tax = parseFloat(item?.tax_master_1?.taxcal) || 0;
    let basePrice = price + (price * tax) / 100;
    const discount = getBestDiscount(item?.price_list_items || []);
    const priceToAdd = discount && discount < basePrice ? discount : basePrice;
    // Flatten item details
    const productForCart = {
      id: item.id,
      item_name: item.itemLocationModel?.item_name || item.name,
      item_image:
        item.itemLocationModel?.item_image || item.image || "placeholder.png",
      item_qty: item.item_qty || item.quantity || 1,
      itemprice: priceToAdd,
      color: item.color || null,
      size: item.size || null,
    };
    addToCart(productForCart);
    console.log("Reorder item:", item);
    Swal.fire({
      html: `
      <div class="flex items-center space-x-3">
        <div class="flex items-center justify-center w-10 h-10 bg-green-600 text-white rounded-full shadow-md">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" 
               viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" 
                  d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
           <p class="text-white font-bold text-base">Added to Cart 🛒</p>
        <p class="text-white/80 text-xs mt-1">The product has been added to your shopping cart!</p>
        </div>
      </div>
    `,
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 1600,
      timerProgressBar: true,
      background: "rgba(0, 0, 0, 0.75)",
      color: "#fff",
      width: "320px",
      padding: "12px 16px",
      customClass: {
        popup:
          "rounded-xl shadow-2xl backdrop-blur-md animate__animated animate__slideInRight",
      },
    });
  };
  const ORDER_TRACKING_STEPS = [
    { key: "placed", label: "Order Placed" },
    { key: "confirmed", label: "Order Confirmed" },
    { key: "ready_to_ship", label: "Ready to Ship" },
    { key: "out_for_delivery", label: "Out for Delivery" },
    { key: "delivered", label: "Delivered" },
  ];

  const STATUS_STEP_INDEX = {
    placed: 0,
    confirmed: 1,
    ready_to_ship: 2,
    out_for_delivery: 3,
    delivered: 4,
  };

  const StepIcon = ({ status }) => {
    if (status === "completed") return <CheckCircle size={12} />;
    if (status === "active") return <Clock size={12} />;
    return <CheckCircle size={12} className="opacity-40" />;
  };
  const ORDER_STATUS_TO_STEP_KEY = {
    placed: "placed",
    "order confirmed": "confirmed",
    "ready to ship": "ready_to_ship",
    "out for delivery": "out_for_delivery",
    delivered: "delivered",
  };



  const OrderTrackingHorizontal = ({ orderStatus }) => {
    const stepKey = ORDER_STATUS_TO_STEP_KEY[orderStatus?.toLowerCase()] || "placed";
    const currentStep = STATUS_STEP_INDEX[stepKey];

    return (
      <div className="flex items-center gap-2 mt-2">
        {ORDER_TRACKING_STEPS.map((step, index) => {
          // ✅ Mark all steps as completed if order is delivered
          const isCompleted = orderStatus?.toLowerCase() === "delivered" || index < currentStep;
          const isActive = !isCompleted && index === currentStep;
          const stepStatus = isCompleted ? "completed" : isActive ? "active" : "pending";

          return (
            <div key={step.key} className="flex-1 relative flex flex-col items-center">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center
                ${isCompleted
                    ? "bg-green-500 text-white"
                    : isActive
                      ? "bg-yellow-400 text-white animate-pulse"
                      : "bg-gray-200 text-gray-400"
                  }`}
              >
                <StepIcon status={stepStatus} />
              </div>

              <p className="text-[10px] mt-1 text-center font-medium text-gray-700">
                {step.label}
              </p>

              {index !== ORDER_TRACKING_STEPS.length - 1 && (
                <div
                  className={`absolute top-1/2 left-1/2 transform -translate-y-1/2 w-full h-[2px]`}
                  style={{ backgroundColor: isCompleted ? "#22c55e" : "#d1d5db" }}
                />
              )}

            </div>
          );
        })}
      </div>
    );
  };



  const startEditProfile = () => {
    setProfileForm({
      id: customer.id,
      first_name: customer.first_name || "",
      last_name: customer.last_name || "",
      email: customer.email || "",
      phone: customer.phone || "",
      // alternate_phone: customer.alternate_phone || "",
      dob: customer.dob || "",
      gender: customer.gender || "",
      billing_address: customer.billing_address || "",
      city: customer.city || "",
      state: customer.state || "",
      country: customer.country || "",
      zipcode: customer.zipcode || "",
    });

    setIsEditing(true);
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  // new 1
  // const underlineInput =
  //   "w-full bg-transparent outline-none  text-sm leading-5";
  const underlineInput = {
    width: "auto",
    display: "inline-block",
    minWidth: "220px",
    border: "none",
    borderBottom: "1px solid #9ca3af", // gray underline
    outline: "none",
    background: "transparent",
    padding: "0px 0px",
    fontSize: "14px",
    borderRadius: "0",
    boxShadow: "none",
    font: "normal",

  };

  const updateProfile = async () => {
    try {
      const res = await axios.post(
        `${constantApi.baseUrl}/customer/update`,
        profileForm,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.data?.status === true) {
        setCustomer(res.data.data);
        localStorage.setItem(
          "customerDetails",
          JSON.stringify(res.data.data)
        );

        Swal.fire({
          icon: "success",
          text: "Profile updated successfully",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 1000,
        });

        setIsEditing(false);
      }
    } catch {
      Swal.fire({
        icon: "error",
        text: "Something went wrong",
      });
    }
  };
  const cancelEditProfile = () => {
    setIsEditing(false);
    setProfileForm({
      id: customer.id,
      first_name: customer.first_name || "",
      last_name: customer.last_name || "",
      email: customer.email || "",
      phone: customer.phone || "",
      dob: customer.dob || "",
      gender: customer.gender || "",
      billing_address: customer.billing_address || "",
      city: customer.city || "",
      state: customer.state || "",
      country: customer.country || "",
      zipcode: customer.zipcode || "",
    });
  };


  if (loadingCustomer) return <BounceLoader />;
  if (!customer) {
    return (
      <div className="container py-10 text-center">
        <p className="text-red-600 font-semibold">Unable to load account details.</p>
        <button
          className="mt-4 px-4 py-2 !bg-blue-600 text-white rounded"
          onClick={() => navigate("/login")}
        >
          Login Again
        </button>
      </div>
    );
  }

  const displayName =
    [customer?.first_name, customer?.last_name].filter(Boolean).join(" ") ||
    customer?.trn_name ||
    customer?.customer_code ||
    "Customer";

  return (
    <>
      {/* Breadcrumb */}
      <div className="container py-4 flex items-center gap-2 text-sm">
        <a
          href="/"
          className="text-primary flex items-center gap-1 hover:text-indigo-600 transition"
        >
          <i className="fa-solid fa-house"></i>
          Home
        </a>
        <span className="text-gray-400">
          <i className="fa-solid fa-chevron-right text-xs"></i>
        </span>
        <p className="text-gray-600 font-medium">Account</p>
      </div>
      <div className="container grid grid-cols-12 items-start gap-6 pt-4 pb-16">
        {/* LEFT SIDEBAR */}
        <div className="col-span-3 space-y-6">
          {/* Profile Card */}
          <div className="px-4 py-4 shadow-lg flex items-center gap-4 bg-gradient-to-r from-indigo-50 via-white to-indigo-50 rounded-xl border border-indigo-100 transition-transform hover:scale-105">
            <img
              src="../assets/images/avatar.png"
              alt="profile"
              className="rounded-full w-16 h-16 border-2 border-indigo-300 p-1 object-cover"
            />
            <div>
              <p className="text-gray-500 text-sm">Welcome back,</p>
              <h4 className="text-gray-800 font-semibold text-lg">
                {displayName}
              </h4>
            </div>
          </div>
          {/* Sidebar Menu */}
          <div className="bg-gray-100 shadow-lg rounded-xl p-5 divide-y divide-gray-200 space-y-4 text-gray-600">
            {/* Manage Account */}
            <div className="space-y-2 pl-8">
              <p className="relative text-indigo-600 font-semibold capitalize mb-2">
                <span className="absolute -left-10 top-0 text-lg bg-indigo-100 text-indigo-600 p-2 rounded-full">
                  <i className="fa-regular fa-address-card"></i>
                </span>
                Manage Account
              </p>
              <p
                className={`relative cursor-pointer pl-2 py-1 rounded-md ${activeSection === "profile"
                  ? "text-indigo-600 font-semibold bg-indigo-50"
                  : "hover:text-indigo-600 hover:bg-indigo-50 transition"
                  }`}
                onClick={() => setActiveSection("profile")}
              >
                Profile
              </p>
              <p
                className={`relative cursor-pointer pl-2 py-1 rounded-md ${activeSection === "address"
                  ? "text-indigo-600 font-semibold bg-indigo-50"
                  : "hover:text-indigo-600 hover:bg-indigo-50 transition"
                  }`}
                onClick={() => setActiveSection("address")}
              >
                Manage Addresses
              </p>
              <p
                className={`relative cursor-pointer pl-2 py-1 rounded-md ${activeSection === "changePassword"
                  ? "text-indigo-600 font-semibold bg-indigo-50"
                  : "hover:text-indigo-600 hover:bg-indigo-50 transition"
                  }`}
                onClick={() => setShowPasswordModal(true)}
              >
                Change Password
              </p>
            </div>
            {/* Orders */}
            <div className="space-y-2 pl-8 pt-4">
              <p
                className={`relative cursor-pointer pl-2 py-1 rounded-md ${activeSection === "orders"
                  ? "text-indigo-600 font-semibold bg-indigo-50"
                  : "hover:text-indigo-600 hover:bg-indigo-50 transition"
                  }`}
                onClick={() => setActiveSection("orders")}
              >
                <span className="absolute -left-10 top-0 text-lg bg-indigo-100 text-indigo-600 p-2 rounded-full">
                  <i className="fa-solid fa-box-archive"></i>
                </span>
                My Orders
              </p>
            </div>
            {/* Payment Methods */}
            <div className="space-y-2 pl-8 pt-4">
              <p
                className={`relative cursor-pointer pl-2 py-1 rounded-md ${activeSection === "payments"
                  ? "text-indigo-600 font-semibold bg-indigo-50"
                  : "hover:text-indigo-600 hover:bg-indigo-50 transition"
                  }`}
                onClick={() => setActiveSection("payments")}
              >
                <span className="absolute -left-10 top-0 text-lg bg-indigo-100 text-indigo-600 p-2 rounded-full">
                  <i className="fa-regular fa-credit-card"></i>
                </span>
                Payment Methods
              </p>
            </div>
            {/* Logout */}
            <div className="space-y-2 pl-8 pt-4">
              <p
                className="relative cursor-pointer font-medium text-red-500 hover:bg-red-50 rounded-md py-1 transition"
                onClick={() => {
                  localStorage.removeItem("customerDetails");
                  localStorage.removeItem("token");
                  localStorage.removeItem("cart");
                  navigate("/login");
                }}
              >
                <span className="absolute -left-10 top-0 text-lg bg-red-100 text-red-500 p-2 rounded-full">
                  <i className="fa-solid fa-right-from-bracket"></i>
                </span>
                Logout
              </p>
            </div>
          </div>
        </div>
        {/* RIGHT SIDE CONTENT */}
        <div className="col-span-9 space-y-6">
          {/* Profile */}

          {activeSection === "profile" && (
            <ProfileSection
              customer={customer}
              loadingCustomer={loadingCustomer}
              isEditing={isEditing}
              isLoading={isLoading}
              profileForm={profileForm}
              underlineInput={underlineInput}
              cancelEditProfile={cancelEditProfile}   // ✅ ADD THIS
              startEditProfile={startEditProfile}
              updateProfile={updateProfile}
              handleProfileChange={handleProfileChange}
              BounceLoader={BounceLoader}
            />
          )}

          {/* Address */}
          {activeSection === "address" && (
            <ShippingAddresses
              embedded={true}
              addresses={addresses}
              refreshAddresses={() =>
                fetchShippingAddresses(customer.id || customer.customer_id)
              }
            />
          )}
          {/* Orders */}
          {activeSection === "orders" && (
            <OrdersSection
              customerOrders={customerOrders}
              ordersLoading={ordersLoading}
              ordersError={ordersError}
              handleAddToCart={handleAddToCart}
              imageBaseUrl={imageBaseUrl}
              OrderTrackingHorizontal={OrderTrackingHorizontal}
              BounceLoader={BounceLoader}
            />
          )}

          {/* Payments */}
          {activeSection === "payments" && (
            <div className="shadow rounded bg-white px-4 pt-6 pb-8 hover:shadow-lg transition">
              <h3 className="font-medium text-gray-800 text-lg mb-4">
                Payment Methods
              </h3>
              {paymentMethods.length === 0 ? (
                <p className="text-gray-700 font-medium">
                  No payment methods found
                </p>
              ) : (
                paymentMethods.map((pay, i) => (
                  <div key={i} className="mb-4 border p-4 rounded bg-gray-50">
                    <p className="font-medium text-gray-800">
                      {pay.card_type || pay.method}
                    </p>
                    <p className="text-gray-600">
                      {pay.card_number || pay.details}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
          {/* Wishlist */}
          {activeSection === "wishlist" && (
            <div className="shadow rounded bg-white px-4 pt-6 pb-8 hover:shadow-lg transition">
              <h3 className="font-medium text-gray-800 text-lg mb-4">
                My Wishlist
              </h3>
              {wishlist.length === 0 ? (
                <p className="text-gray-700 font-medium">
                  No items in wishlist
                </p>
              ) : (
                wishlist.map((item, i) => (
                  <div
                    key={i}
                    className="mb-4 border p-4 rounded bg-gray-50 flex items-center gap-4"
                  >
                    <img
                      src={`${imageBaseUrl}${(item.item_image || "").replace(
                        /^\/+/,
                        ""
                      )}`}
                      className="w-16 h-16 rounded-lg object-cover border shadow-sm"
                      alt={item.item_name}
                    />
                    <div className="flex-1">
                      <p className="text-gray-900 font-medium">
                        {item.item_name}
                      </p>
                      <p className="text-gray-800 font-semibold">
                        ₹{item.price}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
      {/* PASSWORD MODAL */}
      <PasswordModal
        show={showPasswordModal}
        customerEmail={customer?.email}
        newPassword={newPassword}
        confirmPassword={confirmPassword}
        loading={loading}
        message={message}
        setNewPassword={setNewPassword}
        setConfirmPassword={setConfirmPassword}
        onClose={() => setShowPasswordModal(false)}
        onUpdate={handlePasswordUpdate}
      />

    </>
  );
}
export default Accounts;

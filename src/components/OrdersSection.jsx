import { useNavigate } from "react-router-dom";
import constantApi from "../constantApi";
import ImageWithFallback from "./ImageWithFallback";

const canCancelOrder = (status) => true;

const canReturnOrder = (status, orderDate) => {
  if (!status || status.toLowerCase() !== "delivered") return false;

  const deliveredDate = new Date(orderDate);
  const today = new Date();
  const diffDays = (today - deliveredDate) / (1000 * 60 * 60 * 24);

  return diffDays <= 7;
};

const getItemImageSrc = (item, imageBaseUrl) => {
  const img =
    item?.itemLocationModel?.item_image ||
    item?.item_image ||
    item?.image ||
    item?.itemLocationMaster?.item_image ||
    item?.item_details?.item_image;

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

const OrdersSection = ({
  customerOrders,
  ordersLoading,
  ordersError,
  BounceLoader,
  handleAddToCart,
  imageBaseUrl,
  OrderTrackingHorizontal,
}) => {
  const navigate = useNavigate();

  if (ordersLoading) return <BounceLoader />;
  if (ordersError) return <p className="text-red-500 text-center mt-4">{ordersError}</p>;
  if (!customerOrders || customerOrders.length === 0)
    return <p className="text-gray-500 text-center mt-4">No orders found.</p>;

  return (
    <div className="max-h-[520px] overflow-y-auto pr-1 space-y-3">
      <h2 className="text-lg font-semibold mb-2 text-gray-800 border-b pb-1">
        My Orders
      </h2>

      {Array.isArray(customerOrders) &&
        customerOrders.map((order) => (
          <OrderCard
            key={order._id || order.id || order.order_number}
            order={order}
            handleAddToCart={handleAddToCart}
            navigate={navigate}
            imageBaseUrl={imageBaseUrl}
            OrderTrackingHorizontal={OrderTrackingHorizontal}
          />
        ))}
    </div>
  );
};

export default OrdersSection;

/* Reusable OrderCard component */
const OrderCard = ({ order, handleAddToCart, navigate, imageBaseUrl, OrderTrackingHorizontal }) => {
  const itemsList = order.order_details || order.items || [];

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-4 hover:shadow-md transition-all duration-200">
      {/* HEADER */}
      <div className="flex justify-between items-start flex-wrap text-xs text-gray-600 gap-1 mb-2">
        <div>
          <p className="font-semibold text-gray-800">ORDER DATE</p>
          <p>{order.order_date ? new Date(order.order_date).toLocaleDateString() : (order.date || new Date().toLocaleDateString())}</p>
        </div>
        <div className="text-right">
          <p className="font-semibold text-gray-800">ORDER #</p>
          <p className="text-indigo-600 font-bold">{order.order_number || order.order_id}</p>
        </div>
      </div>

      {/* CUSTOMER + TOTAL */}
      <div className="mb-2 text-gray-700 text-xs space-y-0.5">
        <p>
          <span className="font-medium">Customer:</span>{" "}
          {order.customer_details?.first_name} {order.customer_details?.last_name}
          {order.customer_details?.trn_name &&
            !order.customer_details?.first_name &&
            order.customer_details.trn_name}
          {!order.customer_details?.first_name && !order.customer_details?.trn_name && (order.customer_name || "Customer")}
        </p>
        <p>
          <span className="font-medium">Total Amount:</span> ₹{Math.round(Number(order.grand_total || order.total_amount || order.total || 0))}
        </p>
      </div>

      {/* ITEMS */}
      {itemsList.length > 0 && (
        <div className="border-t border-gray-200 pt-2 mt-2 space-y-2">
          <h3 className="font-medium mb-1 text-gray-800 text-xs uppercase tracking-wide">Ordered Items ({itemsList.length}):</h3>
          {itemsList.map((item, index) => {
            const imgSrc = getItemImageSrc(item, imageBaseUrl);
            const itemName = item.itemLocationModel?.item_name || item.item_name || item.name || "Qurbani Item";
            const qty = item.item_qty || item.quantity || item.qty || 1;
            const price = Number(item.price || item.itemprice || order.grand_total || 0);

            return (
              <div
                key={item._id || item.id || `${order.order_number}-${item.item_id}-${index}`}
                className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg border border-slate-100 text-xs"
              >
                {/* Item Image with Fallback */}
                <div className="w-12 h-12 flex-shrink-0 rounded-lg overflow-hidden border border-slate-200 bg-white">
                  <ImageWithFallback
                    src={imgSrc}
                    alt={itemName}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Item Details */}
                <div className="flex-1 flex flex-col justify-center leading-tight">
                  <p className="text-gray-900 font-bold text-xs line-clamp-1">{itemName}</p>
                  <p className="text-gray-500 text-[11px] mt-0.5">Qty: {qty}</p>
                </div>

                <div className="text-right">
                  <span className="font-bold text-[#c28b5a] text-xs">
                    ₹{Math.round(price * qty).toLocaleString()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ACTIONS */}
      <div className="flex justify-end mt-3 gap-2 flex-wrap border-t pt-2">
        {/* {canCancelOrder(order.status) && (
          <button
            onClick={() =>
              navigate(`/cancel-order/${order.id || order.order_id}`, { state: { order } })
            }
            className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-red-700 transition"
          >
            Cancel Order
          </button>
        )}

        {order.invoice?.invoice_number && (
          <button
            onClick={() =>
              navigate(`/invoice?invoice_number=${order.invoice.invoice_number}`)
            }
            className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-emerald-700 transition"
          >
            View Invoice
          </button>
        )} */}

        <button
          onClick={() =>
            navigate(`/order_details/${order.order_number || order.order_id || order.id || order._id}`, { state: { order } })
          }
          className="!bg-[#c28b5a] !text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-[#a6754a] transition"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

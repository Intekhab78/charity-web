import { useNavigate } from "react-router-dom";
import order_details from "../Pages/OrderDetails"
const canCancelOrder = (status) => true; // always allow cancel


const canReturnOrder = (status, orderDate) => {
  if (!status || status.toLowerCase() !== "delivered") return false;

  const deliveredDate = new Date(orderDate);
  const today = new Date();
  const diffDays = (today - deliveredDate) / (1000 * 60 * 60 * 24);

  return diffDays <= 7;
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
    <div className="max-h-[450px] overflow-y-auto pr-1 space-y-3">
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

/* Small reusable OrderCard component */
const OrderCard = ({ order, handleAddToCart, navigate, imageBaseUrl, OrderTrackingHorizontal }) => {
  return (
    <div className="rounded-lg border border-gray-200 bg-white shadow-sm p-3 hover:shadow-md transition-shadow duration-200">
      {/* HEADER */}
      <div className="flex justify-between items-start flex-wrap text-xs text-gray-600 gap-1 mb-2">
        <div>
          {/* <p className="font-semibold text-gray-800">ORDER PLACED</p> */}
          <p>{new Date(order.order_date).toLocaleDateString()}</p>
        </div>
        <div className="text-right">
          <p className="font-semibold text-gray-800">ORDER #</p>
          <p className="text-blue-600 font-medium">{order.order_number}</p>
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
        </p>
        <p>
          <span className="font-medium">Total:</span> ₹{Math.round(Number(order.grand_total || 0))}
        </p>

        {order.status && (
          <div className="mt-3">
            {/* <p className="text-xs font-semibold text-gray-700 mb-2">Order Tracking</p> */}
            {/* <OrderTrackingHorizontal orderStatus={order.status} /> */}
          </div>
        )}
      </div>

      {/* ITEMS */}
      {order.order_details?.length > 0 && (
        <div className="border-t border-gray-200 pt-2 mt-1 space-y-2">
          <h3 className="font-medium mb-1 text-gray-800 text-sm">Items:</h3>
          {order.order_details.map((item, index) => (
            <div
              key={item._id || item.id || `${order.order_number}-${item.item_id}-${index}`}
              className="flex items-center justify-between gap-2 text-xs"
            >
              {/* Item Image */}
              <img
                src={
                  item?.itemLocationModel?.item_image
                    ? `${imageBaseUrl}${item.itemLocationModel?.item_image.replace(/^\/+/, "")}`
                    : "/placeholder.png"
                }
                alt={item.item_name || "Item"}
                className="w-12 h-12 object-cover rounded border"
              />

              {/* Item Details */}
              <div className="flex-1 flex flex-col leading-tight">
                <p className="text-gray-900 font-medium">{item.itemLocationModel?.item_name || item.name}</p>
                {item.color && <p className="text-gray-600">Color: {item.color}</p>}
                {item.size && <p className="text-gray-600">Size: {item.size}</p>}
                <p className="text-gray-600">Qty: {item.item_qty || item.quantity || 1}</p>
                <p className="text-gray-600">
                  ₹{Math.round(Number(order.grand_total || 0))}
                  {/* Total: ₹{Math.round((Number(item.item_grand_total || item.price || 0) * (item.qty || item.quantity || 1)))} */}
                </p>

              </div>

              {/* Buy Again Button */}
              {/* <button
                onClick={() => handleAddToCart(item)}
                className="!bg-gray-500 text-white px-3 py-1 rounded text-xs hover:bg-blue-600 transition"
              >
                Buy Again
              </button> */}
            </div>
          ))}
        </div>
      )}

      {/* ACTIONS */}
      {/* ACTIONS */}
      <div className="flex justify-end mt-2 gap-2 flex-wrap">
        {canCancelOrder(order.status) && (
          <button
            onClick={() =>
              navigate(`/cancel-order/${order.id}`, { state: { order } })
            }
            className="!bg-red-600 text-white px-3 py-1 rounded text-xs hover:bg-red-700 transition"
          >
            Cancel Order
          </button>
        )}

        {canReturnOrder(order.status, order.order_date) && (
          <button
            onClick={() =>
              navigate(`/return-order/${order.id}`, { state: { order } })
            }
            className="!bg-yellow-500 text-white px-3 py-1 rounded text-xs hover:bg-yellow-600 transition"
          >
            Return Order
          </button>
        )}


        {order.invoice?.invoice_number && (
          <button
            onClick={() =>
              navigate(`/invoice?invoice_number=${order.invoice.invoice_number}`)
            }
            className="!bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700 transition"
          >
            View Invoice
          </button>
        )}

        <button
            onClick={() =>
              navigate(`/order_details/${order.order_number || order.id || order._id}`, { state: { order } })
            }
          className="!bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700 transition"
        >
          View Details
        </button>

      </div>

    </div>
  );
};

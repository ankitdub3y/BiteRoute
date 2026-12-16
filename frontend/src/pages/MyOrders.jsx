import { useEffect, useState } from "react";
import axios from "axios";
import {
  CheckCircle,
  Clock,
  ChefHat,
  Bike,
  PackageCheck,
  XCircle,
} from "lucide-react";

const orderSteps = [
  { status: "PLACED", label: "Order Placed", icon: CheckCircle },
  { status: "CONFIRMED", label: "Confirmed", icon: CheckCircle },
  { status: "PREPARING", label: "Preparing", icon: ChefHat },
  { status: "OUT_FOR_DELIVERY", label: "Out for Delivery", icon: Bike },
  { status: "DELIVERED", label: "Delivered", icon: PackageCheck },
];

function OrderTimeline({ status }) {
  if (status === "CANCELLED") {
    return (
      <div className="mt-6 bg-red-50 border border-red-100 rounded-xl p-4 flex items-center gap-3">
        <XCircle className="text-red-500" size={25} />
        <div>
          <p className="font-bold text-red-700">Order Cancelled</p>
          <p className="text-sm text-red-600">
            This order has been cancelled.
          </p>
        </div>
      </div>
    );
  }

  const currentIndex = orderSteps.findIndex(
    (step) => step.status === status
  );

  return (
    <div className="mt-7">
      <h3 className="font-bold text-gray-900 mb-6">
        Order Tracking
      </h3>

      <div className="flex items-start justify-between relative">

        {orderSteps.map((step, index) => {
          const Icon = step.icon;
          const completed = index <= currentIndex;

          return (
            <div
              key={step.status}
              className="flex-1 flex flex-col items-center relative"
            >
              {index !== 0 && (
                <div
                  className={`absolute right-1/2 top-5 w-full h-1 ${
                    index <= currentIndex
                      ? "bg-green-500"
                      : "bg-gray-200"
                  }`}
                />
              )}

              <div
                className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center ${
                  completed
                    ? "bg-green-500 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                <Icon size={19} />
              </div>

              <p
                className={`text-center text-xs mt-3 font-semibold ${
                  completed ? "text-green-700" : "text-gray-400"
                }`}
              >
                {step.label}
              </p>
            </div>
          );
        })}

      </div>
    </div>
  );
}

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

useEffect(() => {
  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/orders/my-orders",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setOrders(response.data.data || []);
      setError("");
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to fetch orders"
      );
    } finally {
      setLoading(false);
    }
  };

  // Initial API call
  fetchOrders();

  // Automatically refresh every 10 seconds
  const interval = setInterval(fetchOrders, 10000);

  return () => clearInterval(interval);
}, []);


  if (loading) {
    return <p className="text-center py-20">Loading orders...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 py-20">{error}</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">

      <h1 className="text-3xl font-bold mb-3">
        My Orders
      </h1>

      <p className="text-gray-500 mb-8">
        Track your food orders and view your order history.
      </p>

      {orders.length === 0 ? (
        <p className="text-gray-500">No orders found.</p>
      ) : (
        <div className="space-y-6">

          {orders.map((order) => (
            <div
              key={order._id}
              className="border border-gray-100 rounded-2xl p-6 shadow-sm bg-white"
            >

              <div className="flex justify-between flex-wrap gap-3">
                <div>
                  <h2 className="font-bold text-lg">
                    Order #{order._id.slice(-8)}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>

                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    order.orderStatus === "DELIVERED"
                      ? "bg-green-100 text-green-700"
                      : order.orderStatus === "CANCELLED"
                      ? "bg-red-100 text-red-700"
                      : order.orderStatus === "OUT_FOR_DELIVERY"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {order.orderStatus || "PLACED"}
                </span>
              </div>

              <OrderTimeline status={order.orderStatus || "PLACED"} />

              <div className="border-t mt-7 pt-5 space-y-3">

                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between">
                    <span>
                      {item.name} × {item.quantity}
                    </span>

                    <span className="font-semibold">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}

              </div>

              <div className="border-t mt-5 pt-5 flex justify-between flex-wrap gap-3">

                <div>
                  <p className="text-sm text-gray-500">
                    Payment: {order.paymentMethod}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    Address: {order.deliveryAddress}
                  </p>
                </div>

                <p className="text-xl font-bold text-orange-500">
                  ₹{order.totalAmount}
                </p>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default MyOrders;
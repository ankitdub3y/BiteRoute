import { useEffect, useState } from "react";
import {
  CheckCircle,
  ShoppingBag,
  Package,
  MapPin,
  CreditCard,
  ClipboardList,
} from "lucide-react";

import {
  Link,
  useLocation,
  Navigate,
  useParams,
} from "react-router-dom";

import axios from "axios";

function OrderSuccess() {
  const location = useLocation();
  const { id } = useParams();

  const [order, setOrder] = useState(location.state?.order || null);
  const [loading, setLoading] = useState(!location.state?.order);
  const [error, setError] = useState("");

  useEffect(() => {
    if (order) return;

    const fetchOrder = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/orders/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        setOrder(response.data.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load order details."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchOrder();
    } else {
      setError("Order ID not found.");
      setLoading(false);
    }
  }, [id, order]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading order details...</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-6">
        <p className="text-red-500">{error || "Order not found."}</p>
        <Link to="/my-orders" className="text-orange-500 font-semibold">
          Go to My Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="max-w-2xl mx-auto">

        <div className="text-center">
          <CheckCircle size={85} className="mx-auto text-green-500" />

          <h1 className="text-3xl md:text-4xl font-bold mt-6 text-gray-900">
            Order Placed Successfully!
          </h1>

          <p className="text-gray-500 mt-3">
            Thank you for ordering with BiteRoute.
            Your delicious food is being prepared.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border mt-10 p-6 md:p-8">

          <div className="flex items-center justify-between border-b pb-5 gap-4">
            <div>
              <p className="text-gray-500 text-sm">Order ID</p>
              <p className="font-bold break-all mt-1">{order._id}</p>
            </div>

            <span className="bg-green-100 text-green-700 px-3 py-2 rounded-full text-xs font-bold">
              {order.orderStatus}
            </span>
          </div>

          <div className="py-6 border-b">
            <h2 className="font-bold text-lg flex items-center gap-2 mb-5">
              <ClipboardList className="text-orange-500" size={21} />
              Order Summary
            </h2>

            {order.items?.map((item, index) => (
              <div
                key={item._id || index}
                className="flex justify-between gap-4 mb-4 text-sm"
              >
                <span className="text-gray-600">
                  {item.name} × {item.quantity}
                </span>

                <span className="font-semibold whitespace-nowrap">
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}

            <div className="flex justify-between pt-4 border-t font-bold text-lg">
              <span>Total Amount</span>
              <span className="text-orange-500">
                ₹{order.totalAmount}
              </span>
            </div>
          </div>

          <div className="py-6 border-b">
            <h2 className="font-bold text-lg flex items-center gap-2 mb-4">
              <MapPin className="text-orange-500" size={21} />
              Delivery Address
            </h2>

            <p className="text-gray-600 text-sm">
              {order.deliveryAddress}
            </p>
          </div>

          <div className="py-6">
            <h2 className="font-bold text-lg flex items-center gap-2 mb-4">
              <CreditCard className="text-orange-500" size={21} />
              Payment Details
            </h2>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Payment Method</span>
              <span className="font-semibold">{order.paymentMethod}</span>
            </div>

            <div className="flex justify-between text-sm mt-3">
              <span className="text-gray-500">Payment Status</span>
              <span className="text-orange-600 font-semibold">
                {order.paymentStatus}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link
            to="/my-orders"
            className="flex-1 bg-orange-500 text-white py-4 rounded-xl font-semibold hover:bg-orange-600 transition flex items-center justify-center gap-2"
          >
            <Package size={19} />
            Track My Orders
          </Link>

          <Link
            to="/"
            className="flex-1 border bg-white text-gray-800 py-4 rounded-xl font-semibold hover:bg-gray-100 transition flex items-center justify-center gap-2"
          >
            <ShoppingBag size={19} />
            Continue Shopping
          </Link>
        </div>

      </div>
    </div>
  );
}

export default OrderSuccess;
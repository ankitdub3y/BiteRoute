import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [updatingOrder, setUpdatingOrder] = useState(null);

  const token = localStorage.getItem("token");

  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/orders/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrders(response.data.data || []);
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to fetch orders"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (orderId, orderStatus) => {
    try {
      setUpdatingOrder(orderId);

      await axios.put(
        `http://localhost:5000/api/orders/${orderId}/status`,
        { orderStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchOrders();

      alert("Order status updated successfully!");
    } catch (error) {
      alert(
        error.response?.data?.message || "Failed to update order status"
      );
    } finally {
      setUpdatingOrder(null);
    }
  };

  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.totalAmount,
    0
  );

  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "PLACED"
  ).length;

  if (loading) {
    return <p className="text-center py-20">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 py-20">{error}</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">

      <h1 className="text-3xl font-bold">
        Admin Dashboard
      </h1>

      <p className="text-gray-500 mt-2">
        Manage BiteRoute orders and monitor business activity.
      </p>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

        <div className="bg-orange-50 p-6 rounded-2xl">
          <p className="text-gray-500">Total Orders</p>
          <h2 className="text-3xl font-bold mt-2">
            {orders.length}
          </h2>
        </div>

        <div className="bg-green-50 p-6 rounded-2xl">
          <p className="text-gray-500">Total Revenue</p>
          <h2 className="text-3xl font-bold mt-2">
            ₹{totalRevenue}
          </h2>
        </div>

        <div className="bg-blue-50 p-6 rounded-2xl">
          <p className="text-gray-500">Pending Orders</p>
          <h2 className="text-3xl font-bold mt-2">
            {pendingOrders}
          </h2>
        </div>

      </div>

      {/* Orders Table */}
      <div className="mt-12">

        <h2 className="text-2xl font-bold mb-6">
          All Orders
        </h2>

        {orders.length === 0 ? (
          <p className="text-gray-500">No orders found.</p>
        ) : (

          <div className="overflow-x-auto border rounded-2xl">

            <table className="w-full text-left">

              <thead className="bg-orange-50">
                <tr>
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Items</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Update Status</th>
                </tr>
              </thead>

              <tbody>

                {orders.map((order) => (

                  <tr key={order._id} className="border-t">

                    <td className="p-4 font-semibold">
                      #{order._id.slice(-8)}
                    </td>

                    <td className="p-4">
                      <p className="font-semibold">
                        {order.user?.name || "Unknown"}
                      </p>
                      <p className="text-sm text-gray-500">
                        {order.user?.email || ""}
                      </p>
                    </td>

                    <td className="p-4">
                      {order.items.map((item, index) => (
                        <p key={index} className="text-sm">
                          {item.name} × {item.quantity}
                        </p>
                      ))}
                    </td>

                    <td className="p-4 font-bold text-orange-500">
                      ₹{order.totalAmount}
                    </td>

                    <td className="p-4">
                      <span className="bg-orange-50 text-orange-600 px-3 py-2 rounded-lg text-sm font-semibold">
                        {order.orderStatus}
                      </span>
                    </td>

                    <td className="p-4">
                      <select
                        defaultValue=""
                        disabled={updatingOrder === order._id}
                        onChange={(e) =>
                          updateStatus(order._id, e.target.value)
                        }
                        className="border rounded-lg p-2 text-sm"
                      >
                        <option value="" disabled>
                          Update
                        </option>

                        <option value="CONFIRMED">Confirmed</option>
                        <option value="PREPARING">Preparing</option>
                        <option value="OUT_FOR_DELIVERY">
                          Out for Delivery
                        </option>
                        <option value="DELIVERED">Delivered</option>
                        <option value="CANCELLED">Cancelled</option>

                      </select>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default AdminDashboard;
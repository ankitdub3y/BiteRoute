import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [deliveryAddress, setDeliveryAddress] = useState(
    user?.address || ""
  );

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePlaceOrder = async () => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    if (!user) {
      setError("User information not found. Please login again.");
      return;
    }

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!deliveryAddress.trim()) {
      setError("Please enter your delivery address.");
      return;
    }

    const invalidItem = cartItems.find(
      (item) =>
        !item._id ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        !Number.isFinite(Number(item.price)) ||
        Number(item.price) <= 0
    );

    if (invalidItem) {
      setError("Your cart contains an invalid item. Please update your cart.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const orderData = {
        items: cartItems.map((item) => ({
          menuItem: item._id,
          quantity: item.quantity,
        })),
        deliveryAddress: deliveryAddress.trim(),
        paymentMethod,
      };

      const response = await axios.post(
        "http://localhost:5000/api/orders",
        orderData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.data.success) {
        clearCart();

        navigate(`/order-success/${response.data.data._id}`, {
  state: { order: response.data.data },
});
      }
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to place order."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">

      <h1 className="text-3xl font-bold mb-8">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        <div className="lg:col-span-2 bg-white border rounded-2xl p-6">

          <h2 className="text-xl font-bold mb-5">
            Delivery Details
          </h2>

          <label className="block font-medium mb-2">
            Customer Name
          </label>

          <input
            value={user?.name || ""}
            readOnly
            className="w-full border rounded-xl px-4 py-3 mb-5 bg-gray-50"
          />

          <label className="block font-medium mb-2">
            Delivery Address
          </label>

          <textarea
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            placeholder="Enter your complete delivery address"
            rows="4"
            className="w-full border rounded-xl px-4 py-3 outline-none focus:border-orange-500"
          />

          <h2 className="text-xl font-bold mt-7 mb-4">
            Payment Method
          </h2>

          <label className="flex items-center gap-3 border rounded-xl p-4">
            <input
              type="radio"
              value="COD"
              checked={paymentMethod === "COD"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Cash on Delivery (COD)
          </label>

          {error && (
            <p className="text-red-500 mt-5 text-sm">
              {error}
            </p>
          )}

        </div>

        <div className="bg-orange-50 rounded-2xl p-6 h-fit">

          <h2 className="text-2xl font-bold mb-6">
            Order Summary
          </h2>

          {cartItems.map((item) => (
            <div key={item._id} className="flex justify-between mb-4 gap-3">
              <span>
                {item.name} × {item.quantity}
              </span>

              <span className="font-semibold whitespace-nowrap">
                ₹{item.price * item.quantity}
              </span>
            </div>
          ))}

          <div className="border-t pt-4 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-orange-500">₹{cartTotal}</span>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={loading || cartItems.length === 0}
            className="w-full mt-6 bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>

          {cartItems.length === 0 && (
            <button
              onClick={() => navigate("/")}
              className="w-full mt-3 border border-orange-500 text-orange-600 py-3 rounded-xl font-semibold hover:bg-orange-100"
            >
              Explore Restaurants
            </button>
          )}

        </div>

      </div>

    </div>
  );
}

export default Checkout;
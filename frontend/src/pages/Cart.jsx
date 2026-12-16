import { useCart } from "../context/CartContext";
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <ShoppingBag size={60} className="mx-auto text-gray-300" />

        <h2 className="text-3xl font-bold mt-5">
          Your Cart is Empty
        </h2>

        <p className="text-gray-500 mt-3">
          Add some delicious food to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">

      <h1 className="text-3xl font-bold mb-8">
        Your Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-5">

          {cartItems.map((item) => (

            <div
              key={item._id}
              className="flex flex-col sm:flex-row gap-5 border border-gray-100 rounded-2xl p-5 shadow-sm"
            >

              <img
                src={item.image || "https://placehold.co/200x150?text=Food"}
                alt={item.name}
                className="w-full sm:w-36 h-32 object-cover rounded-xl"
              />

              <div className="flex-1">

                <h3 className="text-xl font-bold">
                  {item.name}
                </h3>

                <p className="text-gray-500 mt-2">
                  ₹{item.price} per item
                </p>

                <div className="flex items-center gap-4 mt-4">

                  <button
                    onClick={() =>
                      updateQuantity(item._id, item.quantity - 1)
                    }
                    className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200"
                  >
                    <Minus size={16} />
                  </button>

                  <span className="font-semibold">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      updateQuantity(item._id, item.quantity + 1)
                    }
                    className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200"
                  >
                    <Plus size={16} />
                  </button>

                </div>

              </div>

              <div className="flex sm:flex-col justify-between items-center">

                <p className="text-lg font-bold text-orange-500">
                  ₹{item.price * item.quantity}
                </p>

                <button
                  onClick={() => removeFromCart(item._id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={20} />
                </button>

              </div>

            </div>

          ))}

        </div>

        {/* Order Summary */}
        <div className="bg-orange-50 rounded-2xl p-6 h-fit">

          <h2 className="text-2xl font-bold mb-6">
            Order Summary
          </h2>

          <div className="flex justify-between mb-4">
            <span className="text-gray-600">Items</span>
            <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
          </div>

          <div className="flex justify-between border-t pt-4">
            <span className="font-semibold">Total</span>
            <span className="text-xl font-bold text-orange-500">
              ₹{cartTotal}
            </span>
          </div>

          <button
  onClick={() => navigate("/checkout")}
  className="w-full mt-6 bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition"
>
  Proceed to Checkout
</button>

        </div>

      </div>

    </div>
  );
}

export default Cart;
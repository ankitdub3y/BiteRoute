import {
  ShoppingBag,
  MapPin,
  UserRound,
  Menu,
  X,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  useEffect(() => {
    const updateUser = () => {
      const storedUser = localStorage.getItem("user");

      try {
        setUser(storedUser ? JSON.parse(storedUser) : null);
      } catch {
        setUser(null);
      }
    };

    updateUser();

    window.addEventListener("storage", updateUser);

    return () => window.removeEventListener("storage", updateUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setMenuOpen(false);
    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-5 md:px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="text-2xl md:text-3xl font-bold text-orange-500"
        >
          Bite<span className="text-gray-900">Route.</span>
        </Link>

        {/* Desktop Location */}
        <div className="hidden md:flex items-center gap-2 text-gray-600">
          <MapPin className="text-orange-500" size={20} />
          <span className="text-sm">Delivering to</span>
          <span className="font-semibold text-gray-900">
            Ghaziabad
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">

          {user?.role === "CUSTOMER" && (
            <Link
              to="/my-orders"
              className="font-semibold text-gray-700 hover:text-orange-500"
            >
              My Orders
            </Link>
          )}

          {user?.role === "ADMIN" && (
            <Link
              to="/admin"
              className="font-semibold text-gray-700 hover:text-orange-500"
            >
              Admin Dashboard
            </Link>
          )}

          <Link to="/cart" className="relative text-gray-700 hover:text-orange-500">
            <ShoppingBag size={22} />

            {totalItems > 0 && (
              <span className="absolute -top-3 -right-3 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="font-semibold text-gray-700">
                Hi, {user.name}
              </span>

              <button
                onClick={handleLogout}
                className="bg-gray-900 text-white px-5 py-2.5 rounded-full hover:bg-gray-700"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 bg-orange-500 text-white px-5 py-2.5 rounded-full hover:bg-orange-600"
            >
              <UserRound size={18} />
              Login
            </Link>
          )}

        </div>

        {/* Mobile Cart + Menu Button */}
        <div className="flex md:hidden items-center gap-5">

          <Link to="/cart" className="relative text-gray-700">
            <ShoppingBag size={23} />

            {totalItems > 0 && (
              <span className="absolute -top-3 -right-3 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-800"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 py-5 space-y-5">

          <div className="flex items-center gap-2 text-gray-600">
            <MapPin size={18} className="text-orange-500" />
            <span className="text-sm">Delivering to Ghaziabad</span>
          </div>

          {user?.role === "CUSTOMER" && (
            <Link
              to="/my-orders"
              onClick={() => setMenuOpen(false)}
              className="block font-semibold text-gray-700"
            >
              My Orders
            </Link>
          )}

          {user?.role === "ADMIN" && (
            <Link
              to="/admin"
              onClick={() => setMenuOpen(false)}
              className="block font-semibold text-gray-700"
            >
              Admin Dashboard
            </Link>
          )}

          {user ? (
            <>
              <p className="font-semibold text-gray-700">
                Hi, {user.name}
              </p>

              <button
                onClick={handleLogout}
                className="w-full bg-gray-900 text-white py-3 rounded-xl font-semibold"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-orange-500 text-white py-3 rounded-xl font-semibold"
            >
              <UserRound size={18} />
              Login
            </Link>
          )}

        </div>
      )}

    </nav>
  );
}

export default Navbar;
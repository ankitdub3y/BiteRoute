import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Star, Clock } from "lucide-react";
import { useCart } from "../context/CartContext";

function RestaurantDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    const fetchRestaurantDetails = async () => {
      try {
        const restaurantResponse = await axios.get(
          `http://localhost:5000/api/restaurants/${id}`
        );

        const menuResponse = await axios.get(
          `http://localhost:5000/api/menu`
        );

        setRestaurant(restaurantResponse.data.data);

        const filteredMenu = menuResponse.data.data.filter(
          (item) =>
            item.restaurant?._id === id ||
            item.restaurant === id
        );

        setMenuItems(filteredMenu);

      } catch (error) {
        console.error("Error fetching restaurant:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurantDetails();
  }, [id]);

  if (loading) {
    return <p className="text-center py-20">Loading...</p>;
  }

  if (!restaurant) {
    return <p className="text-center py-20">Restaurant not found.</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">

      <div className="bg-orange-50 rounded-3xl p-8 mb-12">

        <h1 className="text-4xl font-bold text-gray-900">
          {restaurant.name}
        </h1>

        <p className="text-gray-600 mt-3">
          {restaurant.description}
        </p>

        <div className="flex gap-6 mt-5 text-sm">

          <span className="flex items-center gap-2">
            <Star size={18} className="text-yellow-500" />
            {restaurant.rating}
          </span>

          <span className="flex items-center gap-2">
            <Clock size={18} />
            {restaurant.deliveryTime}
          </span>

        </div>

        <p className="text-gray-500 mt-3">
          {restaurant.address}
        </p>

      </div>

      <h2 className="text-3xl font-bold mb-8">
        Our Menu
      </h2>

      {menuItems.length === 0 ? (
        <p className="text-gray-500">
          No menu items available.
        </p>
      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

          {menuItems.map((item) => (

            <div
              key={item._id}
              className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
            >

              <img
                src={
                  item.image ||
                  "https://placehold.co/600x400?text=Food"
                }
                alt={item.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-5">

                <h3 className="text-xl font-bold">
                  {item.name}
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  {item.description}
                </p>

                <div className="flex justify-between items-center mt-5">

                  <span className="text-lg font-bold text-orange-500">
                    ₹{item.price}
                  </span>

                  <span className="text-sm text-gray-500">
                    {item.category}
                  </span>

                </div>

      <button
  onClick={() => addToCart(item)}
  className="w-full mt-4 bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition"
>
  Add to Cart
</button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default RestaurantDetails;
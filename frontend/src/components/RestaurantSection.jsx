import { useEffect, useState } from "react";
import axios from "axios";
import { Star, Clock, ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

function RestaurantSection() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/restaurants"
        );

        setRestaurants(response.data.data || []);
      } catch (err) {
        setError("Unable to load restaurants.");
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  return (
    <section id="restaurants" className="max-w-7xl mx-auto px-6 py-16">

      <p className="text-orange-500 font-bold text-sm tracking-wider">
        TOP RESTAURANTS
      </p>

      <div className="flex justify-between items-center mt-2 mb-10">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Popular Restaurants
          </h2>
          <p className="text-gray-500 mt-2">
            Discover delicious food from the best restaurants.
          </p>
        </div>

        <span className="hidden sm:block text-orange-500 font-semibold">
          Explore All →
        </span>
      </div>

      {loading && (
        <p className="text-gray-500">Loading restaurants...</p>
      )}

      {error && (
        <p className="text-red-500">{error}</p>
      )}

      {!loading && !error && restaurants.length === 0 && (
        <p className="text-gray-500">
          No restaurants available right now.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {restaurants.map((restaurant) => (

          <div
            key={restaurant._id}
            className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >

            <div className="relative overflow-hidden">

              <img
                src={
                  restaurant.image ||
                  "https://placehold.co/600x400?text=Restaurant"
                }
                alt={restaurant.name}
                className="w-full h-56 object-cover group-hover:scale-105 transition duration-500"
              />

              <span className="absolute top-4 left-4 bg-white px-3 py-2 rounded-full text-xs font-bold text-gray-800 shadow">
                Popular Choice
              </span>

            </div>

            <div className="p-6">

              <h3 className="text-xl font-bold text-gray-900">
                {restaurant.name}
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                {restaurant.cuisine}
              </p>

              <div className="flex items-center gap-5 mt-5">

                <span className="flex items-center gap-1 text-sm font-semibold">
                  <Star size={17} className="text-yellow-500 fill-yellow-500" />
                  {restaurant.rating || "New"}
                </span>

                <span className="flex items-center gap-1 text-sm text-gray-500">
                  <Clock size={16} />
                  {restaurant.deliveryTime || "30-40 min"}
                </span>

              </div>

              <div className="flex items-center gap-2 text-gray-500 text-sm mt-4">
                <MapPin size={16} className="text-orange-500" />
                {restaurant.address || "Ghaziabad"}
              </div>

              <Link
                to={`/restaurant/${restaurant._id}`}
                className="w-full mt-6 bg-orange-500 text-white py-3.5 rounded-xl font-semibold hover:bg-orange-600 transition flex items-center justify-center gap-2"
              >
                View Menu <ArrowRight size={17} />
              </Link>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default RestaurantSection;
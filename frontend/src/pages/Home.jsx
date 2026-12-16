import CategorySection from "../components/CategorySection";
import RestaurantSection from "../components/RestaurantSection";

function Home() {
  const exploreRestaurants = () => {
    document.getElementById("restaurants")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 pt-12">

        <section className="bg-orange-50 rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10">

          <div className="max-w-2xl">

            <p className="text-orange-500 font-bold mb-5 tracking-wider">
              DELICIOUS FOOD, DELIVERED FAST
            </p>

            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Order your favourite food with
              <span className="text-orange-500"> BiteRoute.</span>
            </h1>

            <p className="text-gray-600 mt-6 text-lg leading-relaxed">
              Discover the best restaurants around you and enjoy
              delicious meals delivered right to your doorstep.
            </p>

            <button
              onClick={exploreRestaurants}
              className="mt-8 bg-orange-500 text-white px-9 py-4 rounded-full font-bold hover:bg-orange-600 hover:scale-105 transition duration-300 shadow-lg"
            >
              Explore Restaurants →
            </button>

            <div className="flex gap-8 mt-10 text-sm text-gray-600">
              <div>
                <p className="font-bold text-xl text-gray-900">Fast</p>
                <p>Delivery</p>
              </div>

              <div>
                <p className="font-bold text-xl text-gray-900">Fresh</p>
                <p>Food</p>
              </div>

              <div>
                <p className="font-bold text-xl text-gray-900">Easy</p>
                <p>Ordering</p>
              </div>
            </div>

          </div>

          <div className="text-8xl md:text-9xl flex gap-4">
            🍔 🍕
          </div>

        </section>
      </div>

      <CategorySection />
      <RestaurantSection />
    </>
  );
}

export default Home;
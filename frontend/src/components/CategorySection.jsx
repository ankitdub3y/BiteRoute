import {
  Sandwich,
  Pizza,
  Utensils,
  Drumstick,
  CakeSlice,
  Salad
} from "lucide-react";

const categories = [
  { name: "Burgers", icon: Sandwich },
  { name: "Pizza", icon: Pizza },
  { name: "Chinese", icon: Utensils },
  { name: "Chicken", icon: Drumstick },
  { name: "Desserts", icon: CakeSlice },
  { name: "Healthy Food", icon: Salad }
];

function CategorySection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <div className="flex justify-between items-center mb-8">
        <div>
          <p className="text-orange-500 font-semibold text-sm">
            EXPLORE OUR MENU
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-2">
            What's on your mind?
          </h2>
        </div>

        <span className="text-gray-500 text-sm">
          Explore Categories →
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">

        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.name}
              className="bg-orange-50 rounded-2xl p-6 flex flex-col items-center gap-4 hover:bg-orange-100 hover:-translate-y-1 transition cursor-pointer"
            >
              <div className="bg-white rounded-full p-5 shadow-sm">
                <Icon size={32} className="text-orange-500" />
              </div>

              <h3 className="font-semibold text-gray-800 text-center">
                {category.name}
              </h3>
            </div>
          );
        })}

      </div>

    </section>
  );
}

export default CategorySection;
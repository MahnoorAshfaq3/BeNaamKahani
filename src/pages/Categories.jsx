import { categories, categoryLabels, categoryImages } from "../data/stories";
import { Link } from "react-router-dom";

  const Categories = () => {
  return (
    <div className="px-6 py-12 bg-gradient-to-r from-indigo-300 via-white to-purple-300 min-h-screen text-white">

      <h1 className="text-3xl font-bold text-center mb-10 text-purple-950">
        Explore Categories
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

        {categories.map((cat) => (
          <Link
            key={cat}
            to={`/categories/${cat}`}

            className="relative rounded-2xl overflow-hidden group shadow-lg"
          >
            {/* Image */}
            <img
              src={categoryImages[cat]}
              alt={categoryLabels[cat]}
              className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition"></div>

            {/* Text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <h2 className="text-2xl font-bold z-10">
                {categoryLabels[cat]}
              </h2>
            </div>

          </Link>
        ))}

      </div>
    </div>
  );
};

export default Categories;

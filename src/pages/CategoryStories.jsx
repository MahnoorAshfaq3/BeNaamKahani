import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { stories as defaultStories } from "../data/stories";
import { categoryLabels, categoryColors } from "../data/stories";
import { Link } from "react-router-dom";

const CategoryStories = () => {
  const { slug } = useParams();
  const [allStories, setAllStories] = useState([]);

  useEffect(() => {
    const localStories =
      JSON.parse(localStorage.getItem("stories")) || [];

    setAllStories([...localStories, ...defaultStories]);
  }, []);

  const filteredStories = allStories.filter(
    (story) => story.category === slug
  );

  return (
    <div className="  px-6 py-10 bg-gradient-to-r from-indigo-300 via-white to-purple-300 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-center text-sky-800">
        {categoryLabels[slug] || slug}
      </h1>

      {filteredStories.length === 0 && (
        <p className="text-gray-500">
          No stories found in this category.
        </p>
      )}

      <div className="grid md:grid-cols-2 gap-8">
        {filteredStories.map((story) => (
          <div
            key={story.id}
            className="group border border-sky-800 p-5 rounded-xl transition-all duration-500
                      hover:bg-sky-800 hover:shadow-sky-700 "
          >
            <Link to={`/story/${story.id}`}>
              <h2 className="text-lg text-sky-800 font-bold group-hover:text-white transition">
                {story.title}
              </h2>

              <p className="text-sky-600 font-semibold text-sm mt-2 
              group-hover:text-slate-200 transition">
                {story.excerpt || story.content.slice(0, 100) + "..."}
              </p>
            </Link>

            <span
              className={`inline-block mt-4 text-xs font-medium px-4 py-1.5 rounded-full
                          ${categoryColors[story.category] || "bg-gray-200 text-gray-700"} `} >
                          {categoryLabels[story.category] || story.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryStories;

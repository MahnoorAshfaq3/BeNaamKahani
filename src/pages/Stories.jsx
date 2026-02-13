// pages/Stories.jsx
import { useEffect, useState } from "react";
import { stories as defaultStories } from "../data/stories";
import { categoryLabels, categoryColors } from "../data/stories";
import { Link } from "react-router-dom";
const Stories = () => {
  const [allStories, setAllStories] = useState([]);
  useEffect(() => {
    const localStories =
      JSON.parse(localStorage.getItem("stories")) || [];
    setAllStories([...localStories, ...defaultStories]);
  }, []);

  const formatDate = (date) => {
    if (!date) return "";

    const d =
      typeof date === "number" || typeof date === "string"
        ? new Date(date)
        : date instanceof Date
          ? date
          : null;

    if (!d || isNaN(d.getTime())) return "";

    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="px-6 py-10  bg-gradient-to-r from-indigo-300 via-white to-purple-300 min-h-screen">
      <h1 className="text-2xl text-center font-bold mb-6 text-sky-800 ">
        All Stories
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 ">
        {allStories.map((story) => (

          <div
            key={story.id}
            className="group border border-sky-800 p-5 rounded-xl transition-all duration-500
                      hover:bg-sky-800 hover:shadow-sky-700  "
          >
            <Link to={`/categories/${story.category}`} >
              <span
                className={`inline-block mb-4 text-xs font-medium px-4 py-1.5 rounded-full
                          ${categoryColors[story.category] || "bg-gray-200 text-gray-700"}
                          transition-all duration-300  hover:scale-105 hover:shadow-sm  cursor-default `} >
                          {categoryLabels[story.category] || story.category}
              </span>
            </Link>
            <Link to={`/story/${story.id}`}>
              <h2 className="text-lg text-sky-800 font-bold group-hover:text-white transition">
                {story.title}
              </h2>

              <p className="text-sky-600 font-semibold text-sm mt-2 
              group-hover:text-slate-200 transition">
                {story.excerpt || story.content.slice(0, 80) + "..."}
              </p>
            </Link>
            <div className="flex justify-between mt-4 text-xs text-sky-700 
                group-hover:text-slate-300 transition-colors duration-500">
              <span>{story.category}</span>
              <span>{story.likes || 0} likes</span>
              <span>{formatDate(story.createdAt)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stories;

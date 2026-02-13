import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { stories as defaultStories } from "../data/stories";
import { categoryColors } from "../data/stories";

const StoryDetail = () => {
  const { id } = useParams();
  const [story, setStory] = useState(null);

  useEffect(() => {
    const localStories =
      JSON.parse(localStorage.getItem("stories")) || [];

    const allStories = [...localStories, ...defaultStories];

    const foundStory = allStories.find(
      (s) => String(s.id) === String(id)
    );

    setStory(foundStory);
  }, [id]);

  if (!story) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-gray-500 mb-4">Story not found</p>
        <Link to="/" className="text-indigo-600 underline">
          Go back
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-300 via-white to-purple-300 px-6 py-16">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-sky-800">

        <Link to="/" className="text-sm text-indigo-600 underline ">
          ← Back
        </Link>

        <h1 className="text-2xl font-bold mt-4 mb-2 text-sky-800">
          {story.title}
        </h1>

        <span className={`inline-block mb-4 text-xs font-medium px-4 py-1.5 rounded-full
                          ${categoryColors[story.category] || "bg-gray-200 text-gray-700"} `}>
          {story.category}
        </span>

        <p className="text-sky-700 leading-relaxed whitespace-pre-line">
          {story.content}
        </p>

      </div>
    </div>
  );
};

export default StoryDetail;

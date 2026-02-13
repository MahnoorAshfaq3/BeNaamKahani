import { useState } from "react";
import { categoryLabels, categoryColors } from "../data/stories";
import { Link } from "react-router-dom";

const StoryCard = ({ story, onLike }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(story.likes || 0);

  const handleLike = () => {
    if (!isLiked) {
      setIsLiked(true);
      setLikes((prev) => prev + 1);
      onLike && onLike(story.id);
    }
  };

  const formatDate = (date) => {
    if (!date) return "";

    const parsedDate =
      typeof date === "string" || typeof date === "number"
        ? new Date(date)
        : date instanceof Date
          ? date
          : null;

    if (!parsedDate || isNaN(parsedDate)) return "";

    const now = new Date();
    const diffTime = Math.abs(now - new Date(date));
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const readTime = Math.max(
    1,
    Math.ceil((story.content?.length || 0) / 200)
  );

  return (
    <article className="relative bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-300">

      {/* CATEGORY BADGE */}
      <Link to={`/categories/${story.category}`}>
        <span
          className={`
            inline-block mb-4 text-xs font-medium px-4 py-1.5 rounded-full
            ${categoryColors[story.category] || "bg-gray-200 text-gray-700"}
            transition-all duration-300 hover:scale-105 hover:shadow-sm
          `}
        >
          {categoryLabels[story.category] || story.category}
        </span>
      </Link>
      <Link to={`/story/${story.id}`}>
        {/* TITLE */}
        <h3 className="text-lg font-semibold mb-2 text-gray-900">
          {story.title || "Untitled Story"}
        </h3>

        {/* CONTENT */}
        <p className="text-gray-600 text-sm leading-relaxed mb-5 line-clamp-3">
          “{story.content}”
        </p>
      </Link>
      {/* FOOTER */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-300 text-sm text-gray-500">
        <div className="flex gap-4">
          <span>⏱ {readTime} min read</span>
          <span>{formatDate(story.createdAt)}</span>
        </div>

        {/* LIKE BUTTON */}
        <button
          onClick={handleLike}
          className={`flex items-center gap-1 transition ${isLiked ? "text-red-500" : "hover:text-red-500"
            }`}
        >
          ❤️ <span className="font-medium">{likes}</span>
        </button>
      </div>

      {/* DECORATIVE LINE */}
      <div className="absolute top-0 left-6 w-1 h-10 bg-indigo-300 rounded-full -translate-y-1/2 opacity-0 hover:opacity-100 transition" />
    </article>
  );
};

export default StoryCard;

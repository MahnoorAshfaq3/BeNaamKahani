import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import StoryCard from "../components/StoryCard";
import { stories as defaultStories } from "../data/stories";

const Home = () => {
  const [search, setSearch] = useState("");
  const [allStories, setAllStories] = useState([]);

  useEffect(() => {
    const localStories =
      JSON.parse(localStorage.getItem("stories")) || [];

    setAllStories([...localStories, ...defaultStories]);
  }, []);

  const filteredStories = useMemo(() => {
    return allStories.filter((story) =>
      story.title.toLowerCase().includes(search.toLowerCase()) ||
      story.category.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, allStories]);


  const recentStories = useMemo(() => {
    return [...filteredStories]
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 3);
  }, [filteredStories]);


  const popularStories = useMemo(() => {
    return [...filteredStories]
      .sort((a, b) => (b.likes || 0) - (a.likes || 0))
      .slice(0, 3);
  }, [filteredStories]);

  return (
    <div className="bg-gradient-to-r from-indigo-300 via-white to-purple-300 min-h-screen text-gray-900">

      {/* HERO */}
      <section className="relative text-center py-24 px-6 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />

        <div className="relative max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-cyan-900 mb-6">
            Share Your Story, Anonymously
          </h1>
          <p className="text-cyan-900 mb-10 leading-relaxed">
            A safe space for mental health, relationships, and personal struggles.
          </p>
          <Link
            to="/share"
            className="inline-block bg-indigo-600 text-white px-10 py-3 rounded-full shadow-lg hover:bg-indigo-700 transition"
          >
            Share Your Story
          </Link>
        </div>
      </section>

      {/* SEARCH */}
      <section className="max-w-2xl mx-auto px-6 mb-20">
        <input
          type="text"
          placeholder="Search by title or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full text-center py-3 rounded-full border border-gray-400 
               focus:ring-2 focus:ring-indigo-500 outline-none
               hover:shadow-lg transition"
        />
      </section>

      {/* RECENT */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <h2 className="text-2xl font-semibold text-center mb-12">
          Recent Stories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {recentStories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </section>

      {/* POPULAR */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-semibold text-center mb-12">
          Popular Stories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {popularStories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

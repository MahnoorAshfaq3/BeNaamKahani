import { useState } from "react";

const ShareStory = () => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const slugCategory = category
      .toLowerCase()
      .replace(/\s+/g, "-");

    const newStory = {
      id: Date.now(),
      title,
      category: slugCategory,
      content,
      likes: 0,
      createdAt: Date.now(),
    };


    const storedStories =
      JSON.parse(localStorage.getItem("stories")) || [];
    console.log("Stored Stories Before Adding New:", storedStories,);


    //new story
    const updatedStories = [newStory, ...storedStories];
    console.log("Updated Stories After Adding New:", updatedStories);

    // save back to localStorage
    localStorage.setItem("stories", JSON.stringify(updatedStories));

    alert("Your story has been shared anonymously 💙");

    // reset form
    setTitle("");
    setCategory("");
    setContent("");
  };

  return (
    <div className="min-h-screen p-8 bg-gradient-to-r from-indigo-300 via-white to-purple-300">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">

        <h1 className="text-2xl font-bold mb-2 text-cyan-950 text-center">
          Share Your Story
        </h1>
        <p className="text-cyan-900 text-sm mb-6 text-center">
          Your identity will remain completely anonymous.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Title */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-purple-900">
              Story Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full border rounded-lg px-3 py-2  focus:outline-none focus:ring-2 focus:ring-indigo-500 hover:border-indigo-500"
              placeholder="Enter story title (e.g., 'Overcoming Anxiety in College')"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-purple-900">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="w-full border rounded-lg px-3 py-2 hover:border-indigo-500"
            >
              <option value="" disabled className="0">Select category</option>
              <option value="mental-health" className="text-purple-950 ">Mental Health</option>
              <option value="student-life" className="text-purple-950 ">Student Life</option>
              <option value="relationships" className="text-purple-950 ">Relationships</option>
              <option value="social-issues" className="text-purple-950 ">Social Issues</option>
              <option value="career" className="text-purple-950 hover:bg-indigo-700">Career</option>
              <option value="family" className="text-purple-950 ">Family</option>
              <option value="love" className="text-purple-950 ">Love</option>
              <option value="self-growth" className="text-purple-950 ">Self Growth</option>
            </select>
          </div>

          {/* Story Content */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-purple-900">
              Your Story
            </label>
            <textarea
              rows="6"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              className="w-full border rounded-lg px-3 py-2  hover:border-indigo-500"
              placeholder="Write your story here..."
            />
          </div>

          {/* Submit */}
          <div className="flex justify-center mt-4">
            <button
              type="submit"
              className="bg-cyan-900 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
            >
              Submit Anonymously
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default ShareStory;

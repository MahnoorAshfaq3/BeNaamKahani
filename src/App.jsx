import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/home";
import Stories from "./pages/Stories";
import Categories from "./pages/Categories";
import CategoryStories from "./pages/CategoryStories";
import StoryDetail from "./pages/StoryDetail";
import ShareStory from "./pages/ShareStory";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/categories/:slug" element={<CategoryStories />} />
        <Route path="/story/:id" element={<StoryDetail />} />
        <Route path="/share" element={<ShareStory />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;


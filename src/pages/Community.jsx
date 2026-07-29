import { useEffect, useState } from "react";
import axios from "axios";
import { useFilters } from "../context/FilterContext";
import FeedGrid from "../components/community/FeedGrid";
import FeedActionBar from "../components/community/FeedActionBar";

const Community = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);



const {
  communitySearch,
  setCommunitySearch,
  communityCategory,
  setCommunityCategory,
} = useFilters();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get("/communityPosts.json");
        setPosts(response.data);
      } catch (error) {
        console.error("Error fetching community posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const filteredPosts = posts.filter((post) => {
    
const matchesSearch =
  post.user.name
    .toLowerCase()
    .includes(communitySearch.toLowerCase()) ||
  post.caption
    .toLowerCase()
    .includes(communitySearch.toLowerCase());

const matchesCategory =
  communityCategory === "All" ||
  post.category === communityCategory;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold">
        Loading Community...
      </div>
    );
  }

  return (
    <div className="bg-slate-100 min-h-screen py-10">

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 rounded-3xl p-10 text-white shadow-xl">

          <span className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-sm font-medium">
            🌍 Collector Community
          </span>

          <h1 className="text-5xl font-bold mt-5">
            Share. Discover. Inspire.
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-indigo-100 leading-8">
            Explore rare collectibles shared by passionate collectors,
            discover hidden gems, and showcase your own collection with the
            community.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <button className="bg-white text-indigo-700 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition duration-300">
              Explore Posts
            </button>

            <button className="border border-white/40 px-6 py-3 rounded-xl hover:bg-white/10 transition duration-300">
              Share Collection
            </button>
          </div>

        </div>
      </div>

      {/* Search & Filter */}
     <FeedActionBar
  search={communitySearch}
  setSearch={setCommunitySearch}
  category={communityCategory}
  setCategory={setCommunityCategory}
  totalPosts={filteredPosts.length}
/>

      {/* Feed */}
      <FeedGrid posts={filteredPosts} />

    </div>
  );
};

export default Community;
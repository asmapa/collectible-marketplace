import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Heart, MessageCircle, Bookmark } from "lucide-react";
import { useCommunity } from "../../context/CommunityContext";

const PostDetails = () => {
  const { id } = useParams();

  const [post, setPost] = useState(null);

  const {
    toggleLike,
    toggleSave,
    isLiked,
    isSaved,
  } = useCommunity();

  useEffect(() => {
    axios.get("/communityPosts.json").then((res) => {
      const selectedPost = res.data.find(
        (item) => item.id === Number(id)
      );

      setPost(selectedPost);
    });
  }, [id]);

  if (!post) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-slate-100 min-h-screen py-10">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">

        {/* Image */}
        <img
          src={post.image}
          alt={post.caption}
          className="w-full h-[500px] object-cover"
        />

        <div className="p-8">

          {/* User */}
          <div className="flex items-center gap-4">
            <img
              src={post.user.avatar}
              alt={post.user.name}
              className="w-14 h-14 rounded-full"
            />

            <div>
              <h2 className="font-bold text-xl">
                {post.user.name}
              </h2>

              <p className="text-gray-500">
                {post.date}
              </p>
            </div>
          </div>

          {/* Category */}
          <span className="inline-block mt-6 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full">
            {post.category}
          </span>

          {/* Caption */}
          <p className="text-lg leading-8 mt-6">
            {post.caption}
          </p>

          {/* Actions */}
          <div className="flex gap-10 mt-8">

            {/* Like */}
            <button
              onClick={() => toggleLike(post.id)}
              className="flex items-center gap-2 transition active:scale-95"
            >
              <Heart
                size={22}
                className={`transition-all duration-300 ${
                  isLiked(post.id)
                    ? "fill-red-500 text-red-500"
                    : "text-gray-600 hover:text-red-500"
                }`}
              />

              <span className="font-medium">
                {post.likes + (isLiked(post.id) ? 1 : 0)}
              </span>
            </button>

            {/* Comments */}
            <div className="flex items-center gap-2 text-gray-600">
              <MessageCircle size={22} />
              <span>{post.comments}</span>
            </div>

            {/* Save */}
            <button
              onClick={() => toggleSave(post.id)}
              className="flex items-center gap-2 transition active:scale-95"
            >
              <Bookmark
                size={22}
                className={`transition-all duration-300 ${
                  isSaved(post.id)
                    ? "fill-indigo-600 text-indigo-600"
                    : "text-gray-600 hover:text-indigo-600"
                }`}
              />

              <span className="font-medium">
                {isSaved(post.id) ? "Saved" : "Save"}
              </span>
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default PostDetails;
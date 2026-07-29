import {
  Heart,
  MessageCircle,
  Bookmark,
  Ellipsis,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCommunity } from "../../context/CommunityContext";

const FeedCard = ({ post }) => {
  const navigate = useNavigate();

  const {
    toggleLike,
    toggleSave,
    isLiked,
    isSaved,
  } = useCommunity();

  return (
    <div
      onClick={() => navigate(`/community/${post.id}`)}
      className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200 hover:shadow-xl transition duration-300 cursor-pointer"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <img
            src={post.user.avatar}
            alt={post.user.name}
            className="w-12 h-12 rounded-full object-cover border"
          />

          <div>
            <h3 className="font-semibold text-gray-800">
              {post.user.name}
            </h3>

            <p className="text-sm text-gray-500">
              {post.date}
            </p>
          </div>
        </div>

        <button
          onClick={(e) => e.stopPropagation()}
          className="text-gray-500 hover:text-black transition"
        >
          <Ellipsis size={22} />
        </button>
      </div>

      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={post.image}
          alt={post.caption}
          className="w-full h-[450px] object-cover hover:scale-105 transition duration-500"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center px-5 pt-4">
        <div className="flex items-center gap-6">

          {/* Like */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleLike(post.id);
            }}
            className="flex items-center gap-2 transition active:scale-90"
          >
            <Heart
              size={24}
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
          <button
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-2 hover:text-indigo-600 transition"
          >
            <MessageCircle size={24} />

            <span className="font-medium">
              {post.comments}
            </span>
          </button>
        </div>

        {/* Save */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleSave(post.id);
          }}
          className="transition active:scale-90"
        >
          <Bookmark
            size={24}
            className={`transition-all duration-300 ${
              isSaved(post.id)
                ? "fill-indigo-600 text-indigo-600"
                : "text-gray-600 hover:text-indigo-600"
            }`}
          />
        </button>
      </div>

      {/* Caption */}
      <div className="px-5 py-4">
        <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-medium px-3 py-1 rounded-full mb-3">
          {post.category}
        </span>

        <p className="text-gray-800 leading-7">
          <span className="font-semibold mr-2">
            {post.user.name}
          </span>

          {post.caption}
        </p>
      </div>
    </div>
  );
};

export default FeedCard;
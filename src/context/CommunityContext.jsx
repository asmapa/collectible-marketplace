import { createContext, useContext, useEffect, useState } from "react";

const CommunityContext = createContext();

export const CommunityProvider = ({ children }) => {
  const [likedPosts, setLikedPosts] = useState(() => {
    return JSON.parse(localStorage.getItem("likedPosts")) || [];
  });

  const [savedPosts, setSavedPosts] = useState(() => {
    return JSON.parse(localStorage.getItem("savedPosts")) || [];
  });

  useEffect(() => {
    localStorage.setItem("likedPosts", JSON.stringify(likedPosts));
  }, [likedPosts]);

  useEffect(() => {
    localStorage.setItem("savedPosts", JSON.stringify(savedPosts));
  }, [savedPosts]);

  const toggleLike = (postId) => {
    setLikedPosts((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId]
    );
  };

  const toggleSave = (postId) => {
    setSavedPosts((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId]
    );
  };

  const isLiked = (postId) => likedPosts.includes(postId);

  const isSaved = (postId) => savedPosts.includes(postId);

  return (
    <CommunityContext.Provider
      value={{
        likedPosts,
        savedPosts,
        toggleLike,
        toggleSave,
        isLiked,
        isSaved,
      }}
    >
      {children}
    </CommunityContext.Provider>
  );
};

export const useCommunity = () => useContext(CommunityContext);
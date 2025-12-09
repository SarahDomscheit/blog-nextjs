"use client";

import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
      setIsLiked(false);
    } else {
      setLikes(likes + 1);
      setIsLiked(true);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleLike}
        className={`px-4 py-2 rounded-lg font-semibold transition-all ${
          isLiked
            ? "bg-red-500 text-white hover:bg-red-600"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
        }`}
        aria-label={isLiked ? "Unlike post" : "Like post"}
      >
        {isLiked ? "❤️ Liked" : "🤍 Like"}
      </button>
      <span className="text-lg font-medium text-gray-700">
        {likes} {likes === 1 ? "Like" : "Likes"}
      </span>
    </div>
  );
}

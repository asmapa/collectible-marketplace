import FeedCard from "./FeedCard";

const FeedGrid = ({ posts }) => {
  return (
    <div className="max-w-[1600px] mx-auto px-4 py-8">
      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <FeedCard
            key={post.id}
            post={post}
          />
        ))}
      </div>
    </div>
  );
};

export default FeedGrid;
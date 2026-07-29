import { Search } from "lucide-react";

const FeedActionBar = ({
  search,
  setSearch,
  category,
  setCategory,
  totalPosts,
}) => {
  const categories = [
    "All",
    "Trading Cards",
    "Coins",
    "LEGO",
    "Comics",
    "Figures",
    "Stamps",
    "Vinyl Records",
    "Die-cast Cars",
    "Sports Cards",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 mb-8">

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Community Feed
            </h1>

            <p className="text-slate-500 mt-1">
              Discover amazing collectibles shared by collectors.
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm text-slate-500">
              Total Posts
            </p>

            <h2 className="text-3xl font-bold text-indigo-600">
              {totalPosts}
            </h2>
          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-6">

          {/* Search */}

          <div className="relative">

            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
            />

          </div>

          {/* Category */}

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            {categories.map((cat) => (
              <option
                key={cat}
                value={cat}
              >
                {cat}
              </option>
            ))}
          </select>

        </div>

      </div>

    </div>
  );
};

export default FeedActionBar;
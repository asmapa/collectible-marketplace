import { useMemo, useState } from "react";
import { useCollection } from "../context/CollectionContext";
import ProductGrid from "../components/marketplace/ProductGrid";
import ActionBar from "../components/marketplace/ActionBar";

const MyCollection = () => {
  const { owned, wishlist, selling } = useCollection();

  const [activeTab, setActiveTab] = useState("owned");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [condition, setCondition] = useState("All");
  const [sort, setSort] = useState("Newest");

  const products =
    activeTab === "owned"
      ? owned
      : activeTab === "wishlist"
      ? wishlist
      : selling;

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (search.trim()) {
      result = result.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category Filter
    if (category !== "All") {
      result = result.filter(
        (item) => item.category === category
      );
    }

    // Condition Filter
    if (condition !== "All") {
      result = result.filter(
        (item) => item.condition === condition
      );
    }

    // Sort
    switch (sort) {
      case "Price Low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "Price High":
        result.sort((a, b) => b.price - a.price);
        break;

      case "Estimated Value":
        result.sort(
          (a, b) =>
            (b.estimatedValue || 0) -
            (a.estimatedValue || 0)
        );
        break;

      case "Title":
        result.sort((a, b) =>
          a.title.localeCompare(b.title)
        );
        break;

      default:
        break;
    }

    return result;
  }, [products, search, category, condition, sort]);

  return (
    <main className="max-w-[1500px] mx-auto px-6 py-8">
      <div className="mb-8 border-b pb-6">
  <p className="text-indigo-600 font-semibold uppercase tracking-wider text-sm">
    Personal Dashboard
  </p>

  <h1 className="text-4xl font-bold text-slate-900 mt-2">
    My Collection
  </h1>

  <p className="mt-3 text-gray-600 max-w-2xl">
    Keep track of your collectibles, wishlist, and items ready for trading or selling.
  </p>
</div>

      {/* Tabs */}
      {/* Collection Tabs */}
<div className="mb-8">
  <div className="inline-flex bg-white rounded-2xl shadow-md border border-gray-200 p-1">

    <button
      onClick={() => setActiveTab("owned")}
      className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 font-medium ${
        activeTab === "owned"
          ? "bg-indigo-600 text-white shadow-lg"
          : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-600"
      }`}
    >
      <span className="text-lg">📦</span>
      <div className="text-left">
        <p className="text-sm">Owned</p>
        <p className="text-xs opacity-80">{owned.length} Items</p>
      </div>
    </button>

    <button
      onClick={() => setActiveTab("wishlist")}
      className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 font-medium ${
        activeTab === "wishlist"
          ? "bg-rose-500 text-white shadow-lg"
          : "text-gray-600 hover:bg-rose-50 hover:text-rose-500"
      }`}
    >
      <span className="text-lg">❤️</span>
      <div className="text-left">
        <p className="text-sm">Wishlist</p>
        <p className="text-xs opacity-80">{wishlist.length} Items</p>
      </div>
    </button>

    <button
      onClick={() => setActiveTab("selling")}
      className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 font-medium ${
        activeTab === "selling"
          ? "bg-emerald-600 text-white shadow-lg"
          : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-600"
      }`}
    >
      <span className="text-lg">💰</span>
      <div className="text-left">
        <p className="text-sm">Selling</p>
        <p className="text-xs opacity-80">{selling.length} Items</p>
      </div>
    </button>

  </div>
</div>

      {/* Search, Filter & Sort */}
      <ActionBar
        title="My Collection"
        placeholder="Search your collection..."
        totalProducts={filteredProducts.length}
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        condition={condition}
        setCondition={setCondition}
        sort={sort}
        setSort={setSort}
      />

      {/* Products */}
      <ProductGrid
        products={filteredProducts}
        title=""
        view={activeTab}
      />
    </main>
  );
};

export default MyCollection;
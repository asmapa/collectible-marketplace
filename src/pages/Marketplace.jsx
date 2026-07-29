import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { useFilters } from "../context/FilterContext";
import HeroGallery from "../components/layout/HeroGallery";
import MarketplaceToolbar from "../components/marketplace/ActionBar";
import ProductGrid from "../components/marketplace/ProductGrid";
import EmptyState from "../components/common/EmptyState";

const Marketplace = () => {
  const [condition, setCondition] = useState("All");

  const {
    marketplaceSearch,
    setMarketplaceSearch,
    marketplaceCategory,
    setMarketplaceCategory,
    marketplaceSort,
    setMarketplaceSort,
  } = useFilters();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("/products.json");
        setProducts(response.data);
      } catch (err) {
        setError("Failed to load products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Search
    if (marketplaceSearch.trim()) {
      filtered = filtered.filter((product) =>
        product.title
          .toLowerCase()
          .includes(marketplaceSearch.toLowerCase())
      );
    }

    // Category
    if (marketplaceCategory !== "All") {
      filtered = filtered.filter(
        (product) => product.category === marketplaceCategory
      );
    }

    // Condition
    if (condition !== "All") {
      filtered = filtered.filter(
        (product) => product.condition === condition
      );
    }

    // Sort
    switch (marketplaceSort) {
      case "Price Low":
        filtered.sort((a, b) => a.price - b.price);
        break;

      case "Price High":
        filtered.sort((a, b) => b.price - a.price);
        break;

      default:
        filtered.sort((a, b) => b.id - a.id);
    }

    return filtered;
  }, [
    products,
    marketplaceSearch,
    marketplaceCategory,
    condition,
    marketplaceSort,
  ]);

  if (loading) {
    return (
      <div className="text-center py-20 text-xl">
        Loading products...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 text-red-600 text-xl">
        {error}
      </div>
    );
  }

  return (
    <main className="max-w-[1500px] mx-auto px-6 py-8">


        <HeroGallery />
      <MarketplaceToolbar
        totalProducts={filteredProducts.length}
        search={marketplaceSearch}
        setSearch={setMarketplaceSearch}
        category={marketplaceCategory}
        setCategory={setMarketplaceCategory}
        condition={condition}
        setCondition={setCondition}
        sort={marketplaceSort}
        setSort={setMarketplaceSort}
      />

      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} />
      ) : (
        <EmptyState
          title="No Products Found"
          message="Try changing your search or filters."
        />
      )}
    </main>
  );
};

export default Marketplace;
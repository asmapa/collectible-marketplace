import { Heart, MapPin, User, Plus, Minus } from "lucide-react";
import { Link } from "react-router-dom";
import { useCollection } from "../../context/CollectionContext";

const ProductCard = ({ product, view = "marketplace" }) => {
  const {
    title,
    category,
    condition,
    price,
    seller,
    location,
    image,
  } = product;

  const {
    owned,
    wishlist,
    selling,
    addToOwned,
    addToWishlist,
    removeFromOwned,
    removeFromWishlist,
    removeFromSelling,
    moveWishlistToOwned,
    moveToSelling,
    moveToOwned,
  } = useCollection();

  const isInOwned = owned.some(
    (item) => item.id === product.id
  );

  const isInWishlist = wishlist.some(
    (item) => item.id === product.id
  );

  const isInSelling = selling.some(
    (item) => item.id === product.id
  );

  
    return (
  <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group">
    {/* Product Image */}
    <div className="relative overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        onError={(e) => {
          e.target.src = "https://placehold.co/600x400?text=No+Image";
        }}
      />

      {/* Wishlist Button - only in Marketplace */}
      {view === "marketplace" && (
        <button
          onClick={() => addToWishlist(product)}
          className={`absolute top-3 right-3 p-2 rounded-full shadow transition ${
            isInWishlist
              ? "bg-rose-500 text-white"
              : "bg-white hover:bg-rose-50"
          }`}
        >
          <Heart
            size={18}
            className={isInWishlist ? "fill-current" : "text-rose-500"}
          />
        </button>
      )}
    </div>

    {/* Product Details */}
    <div className="p-5">
      <div className="flex justify-between items-center mb-3">
        <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full">
          {category}
        </span>

        <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
          {condition}
        </span>
      </div>

      <h2 className="text-lg font-bold text-slate-800 line-clamp-2">
        {title}
      </h2>

      <p className="text-2xl font-bold text-indigo-600 mt-3">
        ${price}
      </p>

      <div className="mt-2 space-y-1 text-sm text-gray-600">
  {product.estimatedValue && (
    <p>
      <span className="font-semibold">Estimated Value:</span> $
      {product.estimatedValue}
    </p>
  )}

  {product.dateAdded && (
    <p>
      <span className="font-semibold">Date Added:</span>{" "}
      {product.dateAdded}
    </p>
  )}
</div>

      <div className="flex items-center gap-2 text-gray-500 text-sm mt-4">
        <User size={16} />
        <span>{seller}</span>
      </div>

      <div className="flex items-center gap-2 text-gray-500 text-sm mt-2">
        <MapPin size={16} />
        <span>{location}</span>
      </div>

      <div className="flex gap-2 mt-5">
        <Link
          to={`/product/${product.id}`}
          className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition text-center"
        >
          View Details
        </Link>

        {view === "marketplace" && (
          <button
            onClick={() => addToOwned(product)}
            disabled={isInOwned}
            className={`flex items-center justify-center px-4 rounded-lg ${
              isInOwned
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-emerald-600 hover:bg-emerald-700 text-white"
            }`}
          >
            <Plus size={18} />
          </button>
        )}

        {view === "owned" && (
          <>
            <button
              onClick={() => moveToSelling(product.id)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-3 rounded-lg"
            >
              Sell
            </button>

            <button
              onClick={() => removeFromOwned(product.id)}
              className="bg-red-600 hover:bg-red-700 text-white px-3 rounded-lg"
            >
              <Minus size={18} />
            </button>
          </>
        )}

        {view === "wishlist" && (
          <>
            <button
              onClick={() => moveWishlistToOwned(product.id)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 rounded-lg"
            >
              Move
            </button>

            <button
              onClick={() => removeFromWishlist(product.id)}
              className="bg-red-600 hover:bg-red-700 text-white px-3 rounded-lg"
            >
              <Minus size={18} />
            </button>
          </>
        )}

        {view === "selling" && (
          <>
            <button
              onClick={() => moveToOwned(product.id)}
              className="bg-green-600 hover:bg-green-700 text-white px-3 rounded-lg"
            >
              Owned
            </button>

            <button
              onClick={() => removeFromSelling(product.id)}
              className="bg-red-600 hover:bg-red-700 text-white px-3 rounded-lg"
            >
              <Minus size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  </div>
);
  
};

export default ProductCard;
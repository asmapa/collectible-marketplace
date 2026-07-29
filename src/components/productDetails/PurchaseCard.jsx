import { Heart, ShoppingBag, Package } from "lucide-react";
import { useCollection } from "../../context/CollectionContext";

const PurchaseCard = ({ product }) => {
  const {
    addToOwned,
    addToWishlist,
    owned,
    wishlist,
  } = useCollection();

  const isInOwned = owned.some((item) => item.id === product.id);
  const isInWishlist = wishlist.some((item) => item.id === product.id);

  return (
    <div className="bg-white rounded-xl shadow p-6 sticky top-24">
      <h2 className="text-3xl font-bold text-indigo-600">
        ${product.price}
      </h2>

      <p className="text-green-600 mt-2 font-medium">
        In Stock
      </p>

      <button className="w-full mt-6 bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700">
        <ShoppingBag className="inline mr-2" size={18} />
        Buy Now
      </button>

      <button
        onClick={() => addToWishlist(product)}
        disabled={isInWishlist}
        className={`w-full mt-3 py-3 rounded-xl border ${
          isInWishlist
            ? "bg-rose-500 text-white cursor-not-allowed"
            : "hover:bg-gray-50"
        }`}
      >
        <Heart className="inline mr-2" size={18} />
        {isInWishlist ? "Wishlisted" : "Add to Wishlist"}
      </button>

      <button
        onClick={() => addToOwned(product)}
        disabled={isInOwned}
        className={`w-full mt-3 py-3 rounded-xl border ${
          isInOwned
            ? "bg-emerald-600 text-white cursor-not-allowed"
            : "hover:bg-gray-50"
        }`}
      >
        <Package className="inline mr-2" size={18} />
        {isInOwned ? "Added to Collection" : "Add to Collection"}
      </button>
    </div>
  );
};

export default PurchaseCard;
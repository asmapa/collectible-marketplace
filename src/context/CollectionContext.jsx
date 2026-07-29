import { createContext, useContext, useState } from "react";

const CollectionContext = createContext();

export const CollectionProvider = ({ children }) => {
  const [owned, setOwned] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selling, setSelling] = useState([]);

  // =========================
  // OWNED
  // =========================

const addToOwned = (product) => {
  if (owned.some((item) => item.id === product.id)) return;

  if (wishlist.some((item) => item.id === product.id)) {
    alert("This item is already in your wishlist.");
    return;
  }

  const newItem = {
    ...product,
    dateAdded: new Date().toLocaleDateString(),
    estimatedValue: product.price + 100,
  };

  setOwned([...owned, newItem]);
};

  const removeFromOwned = (id) => {
    setOwned(owned.filter((item) => item.id !== id));
  };

  // =========================
  // WISHLIST
  // =========================

  const addToWishlist = (product) => {
    if (wishlist.some((item) => item.id === product.id)) return;

    if (owned.some((item) => item.id === product.id)) {
      alert("This item is already in your owned collection.");
      return;
    }

    setWishlist([...wishlist, product]);
  };

  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  // Move Wishlist -> Owned
const moveWishlistToOwned = (id) => {
  const item = wishlist.find((item) => item.id === id);

  if (!item) return;

  setWishlist(wishlist.filter((item) => item.id !== id));

  const ownedItem = {
    ...item,
    dateAdded: item.dateAdded || new Date().toLocaleDateString(),
    estimatedValue: item.estimatedValue || item.price + 100,
  };

  setOwned([...owned, ownedItem]);
};

  // =========================
  // SELLING
  // =========================

  // Move Owned -> Selling
  const moveToSelling = (id) => {
    const item = owned.find((item) => item.id === id);

    if (!item) return;

    if (selling.some((product) => product.id === id)) return;

    setOwned(owned.filter((item) => item.id !== id));
    setSelling([...selling, item]);
  };

  // Move Selling -> Owned
  const moveToOwned = (id) => {
    const item = selling.find((item) => item.id === id);

    if (!item) return;

    if (owned.some((product) => product.id === id)) return;

    setSelling(selling.filter((item) => item.id !== id));
    setOwned([...owned, item]);
  };

  const removeFromSelling = (id) => {
    setSelling(selling.filter((item) => item.id !== id));
  };

  return (
    <CollectionContext.Provider
      value={{
        owned,
        wishlist,
        selling,

        addToOwned,
        removeFromOwned,

        addToWishlist,
        removeFromWishlist,

        moveWishlistToOwned,

        moveToSelling,
        moveToOwned,
        removeFromSelling,
      }}
    >
      {children}
    </CollectionContext.Provider>
  );
};

export const useCollection = () => {
  return useContext(CollectionContext);
};

export default CollectionContext;
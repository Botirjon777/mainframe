"use client";

import { createContext, useState, useEffect, ReactNode } from "react";

interface WishlistItem {
  _id: string;
  name: string;
  slug: string;
  price?: number;
  length?: number;
}

interface WishlistContextType {
  wishlist: WishlistItem[];
  countWishlists: number; // Added to track number of wishlist items
  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
}

export const WishlistContext = createContext<WishlistContextType>({
  wishlist: [],
  countWishlists: 0,
  addToWishlist: () => {},
  removeFromWishlist: () => {},
});

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    // Load wishlist from local storage on mount
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    // Save wishlist to local storage whenever it changes
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToWishlist = (item: WishlistItem) => {
    setWishlist((prev) => {
      if (prev.some((i) => i._id === item._id)) {
        console.log("Item already in wishlist:", item.name);
        return prev;
      }
      console.log("Adding to wishlist:", item);
      return [...prev, item];
    });
  };

  const removeFromWishlist = (id: string) => {
    setWishlist((prev) => {
      console.log("Removing from wishlist, id:", id);
      return prev.filter((item) => item._id !== id);
    });
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        countWishlists: wishlist.length, // Compute count dynamically
        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

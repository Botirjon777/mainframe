import { useContext } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WishlistContext } from "@/context/WishlistContext";
import { Button } from "@/components/ui/button";

interface WishlistItem {
  _id: string;
  name: string;
  slug: string;
  price?: number;
  length?: number;
}

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useContext(WishlistContext);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 p-6 flex flex-col items-center">
        <h1 className="text-3xl font-bold mb-6">Your Wishlist</h1>
        {wishlist.length === 0 ? (
          <p className="text-center text-gray-500">Your wishlist is empty.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
            {wishlist.map((item: WishlistItem) => (
              <div
                key={item._id}
                className="border rounded-lg p-4 shadow-sm hover:shadow-md"
              >
                <h2 className="text-xl font-semibold">{item.name}</h2>
                <p className="text-gray-700">
                  Price: {item.price ? `$${item.price}` : "N/A"}
                </p>
                {item.length && (
                  <p className="text-gray-700">Length: {item.length} in</p>
                )}
                <div className="mt-4 flex gap-2">
                  <Link to={`/products/cables/${item.slug}`}>
                    <Button>View Product</Button>
                  </Link>
                  <Button
                    variant="destructive"
                    onClick={() => {
                      removeFromWishlist(item._id);
                      console.log("Removed from wishlist:", item.name);
                    }}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

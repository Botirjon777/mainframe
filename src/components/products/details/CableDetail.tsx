import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Cable } from "@/types/product";
import { apiClient } from "@/lib/api";
import { WishlistContext } from "@/context/WishlistContext";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { ConfiguratorState } from "@/types/configurator";
import { toast } from "sonner";

export default function CableDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Cable | null>(null);
  const [selectedOption, setSelectedOption] = useState<{
    length: number;
    price: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { addToWishlist } = useContext(WishlistContext);

  const { addItem } = useCart();

  useEffect(() => {
    console.log("useEffect triggered with slug:", slug);

    if (!slug) {
      console.log("Missing slug, setting error");
      setError("Invalid slug");
      return;
    }

    const fetchProduct = async () => {
      try {
        console.log("Fetching cable with slug:", slug);
        const res = await apiClient.getCableBySlug(slug);
        console.log("Received response:", res);

        if (!res) {
          console.log("No cable data received");
          setError("No cable data found");
          return;
        }

        setProduct(res);
        console.log("Set product state:", res);

        if (res.type === "full-length" && res.options?.length > 0) {
          console.log(
            "Setting selectedOption to first option:",
            res.options[0]
          );
          setSelectedOption(res.options[0]);
        } else {
          console.log(
            "No options available or extension cable, keeping selectedOption as null"
          );
        }
      } catch (err: any) {
        console.error("Error fetching product:", err);
        const errorMessage =
          err.response?.data?.message || "Failed to load product";
        console.log("Setting error:", errorMessage);
        setError(errorMessage);
      }
    };

    fetchProduct();
  }, [slug]);

  if (error) {
    console.log("Rendering error state:", error);
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 p-6 flex flex-col items-center">
          <p className="text-center mt-10 text-red-500">{error}</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    console.log("Rendering loading state, product is null");
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 p-6 flex flex-col items-center">
          <p className="text-center mt-10">Loading...</p>
        </main>
        <Footer />
      </div>
    );
  }

  console.log("Rendering product:", product);

  const handleAddToCart = () => {
    const productConfig = {
      selectedCableOption: product.modelName,
      cableType: product.type,
      cableProduct: product.name,
      powerSupplyBrand: "generic",
      powerSupplySeries: "standard",
      cableLength: product.extensionLength.toString(),
      wireCount: product.wireCounts,
      cableColors: ["#00ff00", "#ff0000", "#0000ff", "#ffff00"],
      combType: "stealth" as const,
      combQuantity: 1,
      combColor: "#000000",
      connectorOrientation: "inside" as const,
      connectorColor: "#000000",
      motherboardMake: "generic",
      motherboardModel: "standard",
      // productType: "cables",
      productId: product._id,
      productName: product.name,
    };

    const price =
      product.type === "extension"
        ? product.price ?? 0
        : selectedOption?.price ?? 0;

    addItem(productConfig, price);
    toast.success(`${product.name} added to cart`);
  };

  const handleAddToWishlist = () => {
    addToWishlist({
      _id: product._id,
      name: product.name,
      slug: product.slug,
      price:
        product.type === "extension" ? product.price : selectedOption?.price,
      length:
        product.type === "extension"
          ? product.extensionLength
          : selectedOption?.length,
    });
    console.log("Added to wishlist:", product.name);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 p-6 flex flex-col items-center">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-96 h-96 object-cover rounded"
        />
        <h1 className="mt-4 text-3xl font-bold">{product.name}</h1>

        {/* Price handling */}
        {product.type === "fullLength" && product.options?.length ? (
          <div className="mt-4 w-64">
            <label className="text-sm font-medium">Select Length:</label>
            <select
              className="w-full border rounded px-2 py-1 mt-1"
              value={selectedOption?.length ?? ""}
              onChange={(e) => {
                const newOpt = product.options.find(
                  (opt) => String(opt.length) === e.target.value
                );
                console.log("Selected option:", newOpt);
                if (newOpt) setSelectedOption(newOpt);
              }}
            >
              <option value="" disabled>
                Select a length
              </option>
              {product.options.map((opt) => (
                <option key={opt.length} value={opt.length}>
                  {opt.length} in — ${opt.price}
                </option>
              ))}
            </select>
            <p className="mt-2 text-xl text-gray-700">
              Price: ${selectedOption?.price ?? 0}
            </p>
          </div>
        ) : (
          <p className="mt-2 text-xl text-gray-700">
            Price: {product.price ? `$${product.price}` : "N/A"}
          </p>
        )}

        {/* Action buttons */}
        <div className="mt-4 flex gap-4">
          <Button
            onClick={handleAddToCart}
            disabled={product.type === "fullLength" && !selectedOption}
          >
            Add to Cart
          </Button>
          <Button variant="outline" onClick={handleAddToWishlist}>
            Add to Wishlist
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}

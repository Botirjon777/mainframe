import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Cable, Comb, Connector } from "@/types/product";
import { apiClient } from "@/lib/api";

export default function ProductDetailPage() {
  const { category, slug } = useParams<{ category: string; slug: string }>();
  const [product, setProduct] = useState<Cable | Comb | Connector | null>(null);
  const [selectedOption, setSelectedOption] = useState<{
    length: number;
    price: number;
  } | null>(null);

  useEffect(() => {
    if (!category || !slug) return;

    const fetchProduct = async () => {
      try {
        let res;

        if (category === "cables") {
          res = await apiClient.getCableBySlug(slug);
        }

        setProduct(res);

        if (category === "cables" && res.options?.length > 0) {
          setSelectedOption(res.options[0]);
        }
      } catch (err) {
        console.error("Error fetching product:", err);
      }
    };

    fetchProduct();
  }, [category, slug]);

  if (!product) return <p className="text-center mt-10">Loading...</p>;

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
        {category === "cables" && "options" in product ? (
          <div className="mt-4 w-64">
            <label className="text-sm font-medium">Select Length:</label>
            <select
              className="w-full border rounded px-2 py-1 mt-1"
              value={selectedOption?.length ?? ""}
              onChange={(e) => {
                const newOpt = product.options.find(
                  (opt) => String(opt.length) === e.target.value
                );
                if (newOpt) setSelectedOption(newOpt);
              }}
            >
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
            Price: {"price" in product ? `$${product.price}` : "N/A"}
          </p>
        )}
      </main>

      <Footer />
    </div>
  );
}

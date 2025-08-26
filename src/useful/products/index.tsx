import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2 } from "lucide-react";
import { apiClient } from "@/lib/api";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ProductCard } from "@/components/products/ProductCard";

const ProductsPage = () => {
  const [activeTab, setActiveTab] = useState("cables");

  // Fetch data for each product type
  const { data: cables = [], isLoading: cablesLoading } = useQuery({
    queryKey: ["cables"],
    queryFn: () => apiClient.getCables({ active: true }),
    select: (res) => res.data.cables,
  });

  const { data: combs = [], isLoading: combsLoading } = useQuery({
    queryKey: ["combs"],
    queryFn: () => apiClient.getCombs({ active: true }),
    select: (res) => res.data.combs,
  });

  const { data: connectors = [], isLoading: connectorsLoading } = useQuery({
    queryKey: ["connectors"],
    queryFn: () => apiClient.getConnectors({ active: true }),
    select: (res) => res.data.connectors,
  });

  const isLoading = cablesLoading || combsLoading || connectorsLoading;

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const ProductGrid = ({ products, category }: { products: any[], category: "cables" | "combs" | "connectors" }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard 
          key={product._id} 
          product={product} 
          category={category}
        />
      ))}
    </div>
  );

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Products</h1>
          <p className="text-muted-foreground text-lg">
            Browse our selection of cables, combs, and connectors
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="cables">Cables ({cables.length})</TabsTrigger>
            <TabsTrigger value="combs">Combs ({combs.length})</TabsTrigger>
            <TabsTrigger value="connectors">Connectors ({connectors.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="cables" className="mt-6">
            <ProductGrid products={cables} category="cables" />
          </TabsContent>

          <TabsContent value="combs" className="mt-6">
            <ProductGrid products={combs} category="combs" />
          </TabsContent>

          <TabsContent value="connectors" className="mt-6">
            <ProductGrid products={connectors} category="connectors" />
          </TabsContent>
        </Tabs>
      </div>
      <Footer />
    </>
  );
};

export default ProductsPage;

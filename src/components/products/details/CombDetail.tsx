import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { apiClient } from "@/lib/api";

const CombDetail = () => {
  const { slug } = useParams();
  const [comb, setComb] = useState(null);

  useEffect(() => {
    const fetchComb = async () => {
      try {
        const res = await apiClient.getCombBySlug(slug);
        setComb(res.data.comb);
      } catch (err) {
        console.error("Error fetching comb:", err);
      }
    };
    fetchComb();
  }, [slug]);

  if (!comb) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">{comb.name}</h1>
      <p>Price: ${comb.price}</p>
      <p>Description: {comb.description}</p>
    </div>
  );
};

export default CombDetail;

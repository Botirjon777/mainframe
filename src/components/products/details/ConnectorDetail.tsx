import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { apiClient } from "@/lib/api";

const ConnectorDetail = () => {
  const { slug } = useParams();
  const [connector, setConnector] = useState(null);

  useEffect(() => {
    const fetchConnector = async () => {
      try {
        const res = await apiClient.getConnectorBySlug(slug);
        setConnector(res.data.connector);
      } catch (err) {
        console.error("Error fetching connector:", err);
      }
    };
    fetchConnector();
  }, [slug]);

  if (!connector) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">{connector.name}</h1>
      <p>Price: ${connector.price}</p>
      <p>Description: {connector.description}</p>
    </div>
  );
};

export default ConnectorDetail;

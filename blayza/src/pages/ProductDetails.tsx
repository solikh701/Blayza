import { useParams } from "react-router-dom";
import "../index.css";

function ProductDetails() {
  const { id } = useParams();

  const productDetails = {
    "therapy-air-smart": {
      name: "Therapy Air Smart",
      description: "An advanced air purification system with smart features.",
      impact: "Improves air quality and reduces allergens.",
    },
    "therapy-air-ion": {
      name: "Therapy Air Ion",
      description: "A powerful air ionizer for cleaner air.",
      impact: "Neutralizes harmful particles and odors.",
    },
  };

  const product = productDetails[id as keyof typeof productDetails];

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold">{product.name}</h1>
      <p className="mt-2">{product.description}</p>
      <p className="mt-4 text-gray-600">Impact: {product.impact}</p>
    </div>
  );
}

export default ProductDetails;

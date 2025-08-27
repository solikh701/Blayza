import { Link } from "react-router-dom";
import "../index.css";

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
}

function ProductCard({ id, name, description }: ProductCardProps) {
  return (
    <div className="border p-4 rounded shadow">
      <h2 className="text-xl font-bold">{name}</h2>
      <p className="mt-2">{description}</p>
      <Link to={`/product/${id}`} className="text-blue-500 mt-4 inline-block">
        Learn More
      </Link>
    </div>
  );
}

export default ProductCard;

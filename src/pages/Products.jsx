import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const Products = () => {
  return (
    <div>
      <Link to="/">
        <ArrowLeft />
      </Link>
      <p>Products</p>
    </div>
  );
};

export default Products;

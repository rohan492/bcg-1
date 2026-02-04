import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const Pricing = () => {
  return (
    <div>
      <Link to="/">
        <ArrowLeft />
      </Link>
      <p>Pricing</p>
    </div>
  );
};

export default Pricing;

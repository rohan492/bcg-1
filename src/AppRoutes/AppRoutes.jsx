import { Route, Routes } from "react-router-dom";
import Products from "../pages/Products";
import Pricing from "../pages/Pricing";
import Home from "../pages/Home";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/manage-products" element={<Products />} />
      <Route path="/pricing-optimization" element={<Pricing />} />
    </Routes>
  );
};

export default AppRoutes;

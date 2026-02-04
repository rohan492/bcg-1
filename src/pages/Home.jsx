import { ArrowRight, ChartColumnIncreasing, PackagePlus } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  const cards = [
    {
      id: 1,
      icon: PackagePlus,
      title: "Create and Manage Product",
      href: "/manage-products",
      sub: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      id: 2,
      icon: ChartColumnIncreasing,
      title: "Pricing Optimization",
      href: "/pricing-optimization",
      sub: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
  ];

  return (
    <div className="bg-gray-900 text-white">
      <img src="/images/bcg.png" alt="BCG Image" width={244} />
      <p>Price Optimization Tool</p>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <p>Home</p>
      <div className="flex justify-between items-center text-black">
        {cards.map(({ icon: Icon, ...card }) => (
          <div className="bg-white">
            {<Icon />}
            <p>{card.title}</p>
            <p>{card.sub}</p>
            <Link to={card.href}>
              <ArrowRight />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;

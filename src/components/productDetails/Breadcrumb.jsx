import { Link } from "react-router-dom";

const Breadcrumb = () => {
  return (
    <div className="text-sm text-gray-500 flex items-center gap-2">
      <Link
        to="/"
        className="hover:text-indigo-600 transition-colors"
      >
        Home
      </Link>

      <span>&gt;</span>

      <Link
        to="/"
        className="hover:text-indigo-600 transition-colors"
      >
        Marketplace
      </Link>

      <span>&gt;</span>

      <span className="font-medium text-slate-700">
        Product Details
      </span>
    </div>
  );
};

export default Breadcrumb;
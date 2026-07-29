import {
  Search,
  MapPin,
  Heart,
  User,
  Package,
  Menu,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useCollection } from "../../context/CollectionContext";
import { Mail } from "lucide-react";
const Navbar = () => {
  const { owned, wishlist } = useCollection();

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">

        {/* Mobile Menu */}
        <button className="lg:hidden">
          <Menu size={28} />
        </button>

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-white text-2xl font-bold">
            C
          </div>

          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Collectora
            </h1>

            <p className="text-xs text-slate-500">
              Discover • Collect • Showcase
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-2xl mx-10">
          <div className="relative w-full">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />

            <input
              type="text"
              placeholder="Search collectibles..."
              className="w-full rounded-xl border border-gray-300 py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Location */}
        <div className="hidden lg:flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100">
          <MapPin className="text-indigo-600" size={20} />

          <div>
            <p className="text-xs text-slate-500">
              Deliver To
            </p>

            <p className="font-semibold">
              Bangalore
            </p>
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6 ml-6">

          {/* Wishlist */}
          <Link
            to="/collection"
            className="relative hover:text-rose-500 transition"
          >
            <Heart size={24} />

            <span className="absolute -top-2 -right-2 bg-rose-500 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center">
              {wishlist.length}
            </span>
          </Link>

          {/* Owned */}
          <Link
            to="/collection"
            className="relative hover:text-emerald-600 transition"
          >
            <Package size={24} />

            <span className="absolute -top-2 -right-2 bg-emerald-600 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center">
              {owned.length}
            </span>
          </Link>

          {/* Profile */}
          <a
  href="#contact"
  className="hover:text-indigo-600 transition"
>
  <Mail size={24} />
</a>

        </div>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden px-4 pb-4">
        <div className="relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />

          <input
            type="text"
            placeholder="Search collectibles..."
            className="w-full rounded-xl border border-gray-300 py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
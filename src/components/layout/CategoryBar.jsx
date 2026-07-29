import { NavLink } from "react-router-dom";

const categories = [
  { name: "Marketplace", path: "/" },
  { name: "Community", path: "/community" },
   { name: "Trading Cards", color: "text-slate-700" },
  { name: "Coins", color: "text-amber-800" },
  { name: "Action Figures", color: "text-sky-800" },
  { name: "Comics", color: "text-emerald-800" },
  { name: "Vintage", color: "text-stone-700" },
];

const CategoryBar = () => {
  return (
    <div className="bg-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-8 overflow-x-auto px-4 h-14 whitespace-nowrap">

          {categories.map((category) =>
            category.path ? (
              <NavLink
                key={category.name}
                to={category.path}
                className={({ isActive }) =>
                  `flex items-center h-full font-medium transition ${
                    isActive
                      ? "text-indigo-600 border-b-2 border-indigo-600"
                      : "text-slate-700 hover:text-indigo-600 hover:border-b-2 hover:border-indigo-600"
                  }`
                }
              >
                {category.name}
              </NavLink>
            ) : (
              <span
                key={category.name}
                className={`flex items-center h-full font-medium cursor-default ${category.color}`}
              >
                {category.name}
              </span>
            )
          )}

        </div>
      </div>
    </div>
  );
};

export default CategoryBar;
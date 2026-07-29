import { Filter } from "lucide-react";

import Toolbar from "../common/Toolbar";
import SearchBar from "../common/SearchBar";
import FilterDropdown from "../common/FilterDropdown";
import SortDropdown from "../common/SortDropdown";

const ActionBar = ({
  title = "Filter",
  placeholder = "Search...",
  totalProducts = 0,

  search,
  setSearch,

  category,
  setCategory,

  condition,
  setCondition,

  sort,
  setSort,
}) => {
  return (
    <Toolbar>
      <div className="flex flex-col gap-6">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

          <div>
            <div className="flex items-center gap-2">
              <Filter size={22} className="text-indigo-600" />

              <h2 className="text-xl font-bold text-slate-800">
                {title}
              </h2>
            </div>

            <p className="text-sm text-gray-500 mt-1">
              Showing{" "}
              <span className="font-semibold text-indigo-600">
                {totalProducts}
              </span>{" "}
              items
            </p>
          </div>

          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder={placeholder}
            className="w-full lg:w-80"
          />

        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">

          <FilterDropdown
            value={category}
            onChange={setCategory}
            options={[
              { value: "All", label: "All Categories" },
              { value: "Trading Cards", label: "Trading Cards" },
              { value: "Coins", label: "Coins" },
              { value: "Comics", label: "Comics" },
              { value: "Action Figures", label: "Action Figures" },
              { value: "Books", label: "Books" },
              { value: "Gaming", label: "Gaming" },
              { value: "Watches", label: "Watches" },
              { value: "Toy Cars", label: "Toy Cars" },
              { value: "LEGO", label: "LEGO" },
            ]}
          />

          <FilterDropdown
            value={condition}
            onChange={setCondition}
            options={[
              { value: "All", label: "All Conditions" },
              { value: "Mint", label: "Mint" },
              { value: "New", label: "New" },
              { value: "Sealed", label: "Sealed" },
              { value: "Excellent", label: "Excellent" },
              { value: "Very Good", label: "Very Good" },
              { value: "Good", label: "Good" },
            ]}
          />

          <SortDropdown
            value={sort}
            onChange={setSort}
            options={[
              { value: "Newest", label: "Newest" },
              { value: "Price Low", label: "Price: Low to High" },
              { value: "Price High", label: "Price: High to Low" },
              { value: "Estimated Value", label: "Estimated Value" },
              { value: "Title", label: "Title (A-Z)" },
            ]}
          />

        </div>

      </div>
    </Toolbar>
  );
};

export default ActionBar;
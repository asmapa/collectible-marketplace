import { Moon, HelpCircle } from "lucide-react";

const TopBar = () => {
  return (
    <div className="bg-slate-800 text-slate-200 text-sm">
      <div className="max-w-7xl mx-auto h-10 px-4 flex items-center justify-between">

        {/* Left */}

        <div className="hidden md:flex items-center gap-6">

          <span className="font-medium text-amber-400">
            ⭐ Discover Rare Collectibles
          </span>

          <span className="hover:text-white cursor-pointer transition">
            Sell Your Collection
          </span>

        </div>

        {/* Right */}

        <div className="flex items-center gap-5">

          

          <button className="flex items-center gap-1 hover:text-white transition">
            <HelpCircle size={16} />
            Help
          </button>

          <button className="flex items-center gap-1 hover:text-white transition">
            <Moon size={16} />
            Dark Mode
          </button>

        </div>

      </div>
    </div>
  );
};

export default TopBar;
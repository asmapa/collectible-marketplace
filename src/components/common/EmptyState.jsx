import { PackageOpen } from "lucide-react";

const EmptyState = ({
  title = "Nothing Found",
  message = "Try changing your search or filters.",
}) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl bg-white py-16 shadow-sm">

      <PackageOpen
        size={70}
        className="text-gray-400"
      />

      <h2 className="mt-4 text-2xl font-semibold">
        {title}
      </h2>

      <p className="mt-2 text-gray-500">
        {message}
      </p>

    </div>
  );
};

export default EmptyState;
const ImageGallery = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <div className="flex gap-4">
        {/* Thumbnail Images */}
        <div className="flex flex-col gap-3">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="w-16 h-16 rounded-lg overflow-hidden border cursor-pointer hover:border-indigo-500"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Main Image */}
        <div className="flex-1">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-[500px] object-cover rounded-xl"
          />
        </div>
      </div>
    </div>
  );
};

export default ImageGallery;
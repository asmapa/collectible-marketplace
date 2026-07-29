const Toolbar = ({ children }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 mb-8">
      {children}
    </div>
  );
};

export default Toolbar;
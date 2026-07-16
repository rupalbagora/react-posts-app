function PageButton({ number, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-10 h-10 rounded-full flex items-center justify-center
      transition-all duration-300
      ${
        active
          ? "bg-white shadow-md text-black font-semibold"
          : "bg-gray-200 text-gray-600 hover:bg-gray-300"
      }`}
    >
      {number}
    </button>
  );
}

export default PageButton;

import PageButton from "./PageButton";

function Pagination({ totalPages, currentPage, onPageChange }) {
  if (totalPages <= 1) return null;

  // Show only 3 page numbers at a time
  const startPage = Math.floor((currentPage - 1) / 3) * 3 + 1;
  const endPage = Math.min(startPage + 2, totalPages);

  const pages = [];

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex justify-center items-center gap-2 mt-10">
      {/* Previous */}
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="w-10 h-10 rounded-full bg-gray-200 text-gray-600
        hover:bg-gray-300 transition disabled:opacity-40"
      >
        &laquo;
      </button>

      {pages.map((page) => (
        <PageButton
          key={page}
          number={page}
          active={page === currentPage}
          onClick={() => onPageChange(page)}
        />
      ))}

      {/* Next */}
      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="w-10 h-10 rounded-full bg-gray-200 text-gray-600
        hover:bg-gray-300 transition disabled:opacity-40"
      >
        &raquo;
      </button>
    </div>
  );
}

export default Pagination;

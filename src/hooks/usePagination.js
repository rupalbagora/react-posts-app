import { paginate } from "../utils/paginate";

function usePagination(items, currentPage, pageSize) {
  const currentItems = paginate(items, currentPage, pageSize);

  const totalPages = Math.ceil(items.length / pageSize);

  return {
    currentItems,
    totalPages,
  };
}

export default usePagination;

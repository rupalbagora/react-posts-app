import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import Header from "../components/Layout/Header";
import Container from "../components/Layout/Container";

import Loader from "../components/Common/Loader";
import ErrorState from "../components/Common/ErrorState";
import EmptyState from "../components/Common/EmptyState";

import PostCard from "../components/Card/PostCard";
import Pagination from "../components/Pagination/Pagination";

import usePagination from "../hooks/usePagination";

import { fetchPosts, setCurrentPage } from "../features/posts/postSlice";

import {
  selectPosts,
  selectLoading,
  selectError,
  selectDeletedIds,
  selectCurrentPage,
} from "../features/posts/selectors";

import { POSTS_PER_PAGE } from "../utils/constants";

function Home() {
  const dispatch = useDispatch();

  const posts = useSelector(selectPosts);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);
  const deletedIds = useSelector(selectDeletedIds);
  const currentPage = useSelector(selectCurrentPage);

  // Fetch posts on first render
  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}, [currentPage]);
  // Remove deleted posts
  const filteredPosts = posts.filter((post) => !deletedIds.includes(post.id));

  // Paginate filtered posts
  const { currentItems, totalPages } = usePagination(
    filteredPosts,
    currentPage,
    POSTS_PER_PAGE,
  );

  // If current page becomes invalid after deleting posts
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      dispatch(setCurrentPage(totalPages));
    }
  }, [currentPage, totalPages, dispatch]);

  return (
    <>
      <Header />
      <div className="bg-blue-50">
        <Container>
          {loading && <Loader />}

          {!loading && error && <ErrorState message={error} />}

          {!loading && !error && filteredPosts.length === 0 && <EmptyState />}

          {!loading && !error && filteredPosts.length > 0 && (
            <>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {currentItems.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>

              <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
                onPageChange={(page) => dispatch(setCurrentPage(page))}
              />
            </>
          )}
        </Container>
      </div>
    </>
  );
}

export default Home;

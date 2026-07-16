export const selectPosts = (state) => state.posts.posts;

export const selectLoading = (state) => state.posts.loading;

export const selectError = (state) => state.posts.error;

export const selectCurrentPage = (state) => state.posts.currentPage;

export const selectDeletedIds = (state) => state.posts.deletedIds;

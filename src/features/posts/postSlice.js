import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchPostsAPI } from "./postApi";
import { LOADER_DELAY } from "../../utils/constants";

// Async Thunk
export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async (_, { rejectWithValue }) => {
    try {
      const posts = await fetchPostsAPI();

      await new Promise((resolve) => setTimeout(resolve, LOADER_DELAY));

      return posts;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Something went wrong",
      );
    }
  },
);

// ✅ Initial State goes here
const initialState = {
  posts: [],
  loading: false,
  error: null,
  currentPage: 1,
  deletedIds: [],
};

// Slice
const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    removePost(state, action) {
      state.deletedIds.push(action.payload);
    },

    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { removePost, setCurrentPage } = postSlice.actions;

export default postSlice.reducer;

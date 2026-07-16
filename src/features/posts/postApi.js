import api from "../../api/axios";

export const fetchPostsAPI = async () => {
  const response = await api.get("/posts");
  return response.data;
};

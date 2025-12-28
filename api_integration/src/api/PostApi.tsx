import axios from "axios";
import type { AxiosResponse } from "axios"
import  type { Post } from "../components/Form"; // reuse Post type

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

// Get all posts
export const getPost = (): Promise<AxiosResponse<Post[]>> => {
  return api.get("/posts");
};

// Delete a post by id
export const deletePost = (id: number): Promise<AxiosResponse> => {
  return api.delete(`/posts/${id}`);
};

// Add new post
export const postData = (post: Omit<Post, "id">): Promise<AxiosResponse<Post>> => {
  return api.post("/posts", post);
};

// Update existing post
export const updateData = (id: number, post: Omit<Post, "id">): Promise<AxiosResponse<Post>> => {
  return api.put(`/posts/${id}`, post);
};

import type { PostType } from "./Types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

export async function getAllPosts(): Promise<PostType[]> {
  const response = await fetch(`${API_URL}/posts`, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

export async function getPostById(id: string) {
  const response = await fetch(`${API_URL}/posts/${id}`, {
    method: "GET",
  });
  const data = await response.json();
  return data;
}
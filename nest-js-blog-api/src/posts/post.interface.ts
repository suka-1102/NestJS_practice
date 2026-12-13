export interface PostType {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
}

export type PostInput = {
  title: string;
  content: string;
  author: string;
};
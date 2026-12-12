import { getAllPosts } from "@/utils/api";
import styles from "@/styles/Home.module.css";
import { PostType } from "@/utils/Types";

export async function getStaticProps() {
  const posts: PostType[] = await getAllPosts();

  return {
    props: {
      posts,
    },
  };
}

type Props = {
  posts: PostType[];
};

export default function Home({ posts }: Props) {
  return (
    <div className={styles.container}>
      <h1>Next.js Blog</h1>
      <ul className={styles.postList}>
        {posts.map((post: PostType) => (
          <li className={styles.post} key={post.id}>
            <h2 className={styles.title}>{post.title}</h2>
            <p className={styles.author}>by {post.author}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Link from 'next/link';
import Image from 'next/image';
import { GetStaticProps } from 'next';
import { Post } from '../../utilities/types';

interface HomeProps {
  posts: Post[];
}

export default function Home({ posts }: HomeProps) {
  return (
    <div>
      {posts.map((post) => (
        <Link key={post.title} href={`/${post.title}`}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Image
              src={post.imageUrl}
              alt={post.title}
              width={100}
              height={100}
              style={{ marginRight: '10px' }}
            />
            <h2>{post.title}</h2>
          </div>
        </Link>
      ))}
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const postsDirectory = path.join(process.cwd(), 'src/posts');
  const filenames = fs.readdirSync(postsDirectory);

  const posts = filenames.map((filename) => {
    const filePath = path.join(postsDirectory, filename);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data } = matter(fileContents);
    const postData = data as Record<string, unknown>;
    return {
      title: String(postData.title ?? ''),
      date: String(postData.date ?? ''),
      imageUrl: String(postData.imageUrl ?? ''),
    } satisfies Pick<Post, 'title' | 'date' | 'imageUrl'>;
  });

  return {
    props: {
      posts,
    },
  };
};

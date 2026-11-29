import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Link from 'next/link';
import { GetStaticProps } from 'next';
import { Post } from '../../utilities/types';

interface HomeProps {
  posts: Post[];
}

export default function Home({ posts }: HomeProps) {
  return (
    <div>
      {posts.map((post) => (
        <Link key={post.title} href={`/${post.title}`} legacyBehavior>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <img src={post.imageUrl} alt={post.title} style={{ width: '100px', marginRight: '10px' }} />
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
    return {
      title: data.title,
      date: data.date,
      imageUrl: data.imageUrl || '',
    };
  });

  return {
    props: {
      posts,
    },
  };
};

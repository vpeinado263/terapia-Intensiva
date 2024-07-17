// src/pages/[slug].js
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { serialize } from 'next-mdx-remote/serialize';
import { MDXRemote } from 'next-mdx-remote';
import Layout from '../components/Layout';

export default function PostPage({ frontmatter, mdxSource }) {
  return (
    <Layout>
      <article className="prose lg:prose-xl">
        <h1>{frontmatter.title}</h1>
        <p>{frontmatter.date}</p>
        <MDXRemote {...mdxSource} />
      </article>
    </Layout>
  );
}

export async function getStaticPaths() {
  const postsDirectory = path.join(process.cwd(), 'src/posts');
  const filenames = fs.readdirSync(postsDirectory);
  const paths = filenames.map((filename) => ({
    params: { slug: filename.replace('.md', '') },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const { slug } = params;
  const filePath = path.join(process.cwd(), 'src/posts', `${slug}.md`);
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data: frontmatter, content } = matter(fileContents);
  const mdxSource = await serialize(content);
  return {
    props: {
      frontmatter,
      mdxSource,
    },
  };
}

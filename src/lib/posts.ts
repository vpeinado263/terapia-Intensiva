import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { serialize } from 'next-mdx-remote/serialize';
import { MDXRemoteSerializeResult } from 'next-mdx-remote';
import {
  PostCategory,
  PostFrontmatter,
  PostSummary,
  Post,
} from '@/utilities/types';

const POSTS_DIRECTORY = path.join(process.cwd(), 'src/posts');

export function getAllPostSlugs(): string[] {
  const filenames = fs.readdirSync(POSTS_DIRECTORY);
  return filenames
    .filter((filename) => filename.endsWith('.md'))
    .map((filename) => filename.replace(/\.md$/, ''));
}

function computeReadingMinutes(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

function isPostFrontmatter(data: unknown, filePath: string): data is PostFrontmatter {
  if (!data || typeof data !== 'object') {
    throw new Error(`Invalid frontmatter in ${filePath}: expected object`);
  }

  const obj = data as Record<string, unknown>;

  const requiredFields: Array<keyof PostFrontmatter> = [
    'title',
    'date',
    'excerpt',
    'category',
    'level',
    'tags',
    'reviewedOn',
  ];

  for (const field of requiredFields) {
    if (!(field in obj)) {
      throw new Error(`Missing required field "${String(field)}" in ${filePath}`);
    }
  }

  if (typeof obj.title !== 'string') {
    throw new Error(`Field "title" must be a string in ${filePath}`);
  }
  if (typeof obj.date !== 'string') {
    throw new Error(`Field "date" must be a string in ${filePath}`);
  }
  if (typeof obj.excerpt !== 'string') {
    throw new Error(`Field "excerpt" must be a string in ${filePath}`);
  }
  if (
    obj.category !== 'glosario' &&
    obj.category !== 'registro' &&
    obj.category !== 'farmacologia' &&
    obj.category !== 'procedimientos' &&
    obj.category !== 'seguridad'
  ) {
    throw new Error(`Invalid category "${obj.category}" in ${filePath}`);
  }
  if (obj.level !== 'estudiante' && obj.level !== 'colega') {
    throw new Error(`Invalid level "${obj.level}" in ${filePath}`);
  }
  if (!Array.isArray(obj.tags) || !obj.tags.every((t) => typeof t === 'string')) {
    throw new Error(`Field "tags" must be string[] in ${filePath}`);
  }
  if (typeof obj.reviewedOn !== 'string') {
    throw new Error(`Field "reviewedOn" must be a string in ${filePath}`);
  }
  if ('draft' in obj && typeof obj.draft !== 'boolean') {
    throw new Error(`Field "draft" must be boolean in ${filePath}`);
  }
  if ('imageUrl' in obj && obj.imageUrl !== undefined && typeof obj.imageUrl !== 'string') {
    throw new Error(`Field "imageUrl" must be string or undefined in ${filePath}`);
  }
  if (
    'sources' in obj &&
    obj.sources !== undefined &&
    (!Array.isArray(obj.sources) || !obj.sources.every((s) => typeof s === 'string'))
  ) {
    throw new Error(`Field "sources" must be string[] or undefined in ${filePath}`);
  }

  return true;
}

function parsePostFile(slug: string): Post {
  const filePath = path.join(POSTS_DIRECTORY, `${slug}.md`);
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);

  isPostFrontmatter(data, filePath);

  const readingMinutes = computeReadingMinutes(content);

  return {
    ...(data as PostFrontmatter),
    slug,
    readingMinutes,
    content,
  };
}

export async function getPostBySlug(slug: string): Promise<{ frontmatter: PostFrontmatter; mdxSource: MDXRemoteSerializeResult }> {
  const filePath = path.join(POSTS_DIRECTORY, `${slug}.md`);
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);

  isPostFrontmatter(data, filePath);

  const mdxSource = await serialize(content);

  return {
    frontmatter: data as PostFrontmatter,
    mdxSource,
  };
}

export function getAllPostSummaries(): PostSummary[] {
  const slugs = getAllPostSlugs();

  const summaries = slugs
    .map((slug) => {
      const post = parsePostFile(slug);
      if (post.draft) return null;
      const { content: _content, ...summary } = post;
      return summary as PostSummary;
    })
    .filter((summary): summary is PostSummary => summary !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return summaries;
}

export function getPostsByCategory(category: PostCategory): PostSummary[] {
  return getAllPostSummaries().filter((post) => post.category === category);
}
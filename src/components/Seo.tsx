import Head from 'next/head';
import { PostFrontmatter } from '@/utilities/types';

interface SeoProps {
  title: string;
  description: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
  canonicalUrl?: string;
}

const SITE_NAME = 'Blog UCI';
const SITE_URL = 'https://blog-uci.example.com';

export default function Seo({
  title,
  description,
  ogImage,
  ogType = 'website',
  publishedTime,
  modifiedTime,
  authors,
  section,
  tags,
  canonicalUrl,
}: SeoProps) {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const url = canonicalUrl ?? SITE_URL;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content={SITE_NAME} />
      {ogImage && <meta property="og:image" content={ogImage} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}

      {ogType === 'article' && (
        <>
          {publishedTime && <meta property="article:published_time" content={publishedTime} />}
          {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
          {authors?.map((author) => (
            <meta key={author} property="article:author" content={author} />
          ))}
          {section && <meta property="article:section" content={section} />}
          {tags?.map((tag) => (
            <meta key={tag} property="article:tag" content={tag} />
          ))}
        </>
      )}

      <meta name="robots" content="index, follow" />
      <link rel="alternate" type="application/rss+xml" title={`${SITE_NAME} RSS Feed`} href={`${SITE_URL}/rss.xml`} />
    </Head>
  );
}

export function generatePostSeo(post: PostFrontmatter & { slug: string; imageUrl?: string }): SeoProps {
  const baseUrl = 'https://blog-uci.example.com';
  return {
    title: post.title,
    description: post.excerpt,
    ogImage: post.imageUrl ? `${baseUrl}${post.imageUrl}` : undefined,
    ogType: 'article',
    publishedTime: post.date,
    modifiedTime: post.reviewedOn,
    section: post.category,
    tags: post.tags,
    canonicalUrl: `${baseUrl}/${post.slug}`,
  };
}
import { MDXRemote, MDXRemoteProps } from 'next-mdx-remote';
import { MDXRemoteSerializeResult } from 'next-mdx-remote';
import Image from 'next/image';
import Link from 'next/link';
import Layout from '@/components/Layout';
import Callout from '@/components/Callout';
import Checklist from '@/components/Checklist';
import SourceList from '@/components/SourceList';
import MedicalDisclaimer from '@/components/MedicalDisclaimer';
import Seo from '@/components/Seo';
import { PostFrontmatter, PostSummary } from '@/utilities/types';
import { getPostBySlug, getAllPostSlugs, getAllPostSummaries } from '@/lib/posts';

interface PostFrontmatterWithReading extends PostFrontmatter {
  readingMinutes: number;
}

interface PostPageProps {
  frontmatter: PostFrontmatterWithReading;
  mdxSource: MDXRemoteSerializeResult;
  prevPost?: PostSummary | null;
  nextPost?: PostSummary | null;
}

const mdxComponents: MDXRemoteProps['components'] = {
  Callout,
  Checklist,
  SourceList,
  h1: (props) => <h1 {...props} className="text-3xl font-bold text-text-primary mt-8 mb-4" />,
  h2: (props) => <h2 {...props} className="text-2xl font-semibold text-text-primary mt-10 mb-4 border-b border-icu-border pb-2" />,
  h3: (props) => <h3 {...props} className="text-xl font-semibold text-text-primary mt-8 mb-3" />,
  p: (props) => <p {...props} className="text-text-secondary leading-relaxed mb-4" />,
  ul: (props) => <ul {...props} className="list-disc list-inside text-text-secondary mb-4 space-y-1" />,
  ol: (props) => <ol {...props} className="list-decimal list-inside text-text-secondary mb-4 space-y-1" />,
  li: (props) => <li {...props} className="leading-relaxed" />,
  blockquote: (props) => (
    <blockquote {...props} className="border-l-4 border-icu-lime pl-4 italic text-text-secondary my-4" />
  ),
  code: (props) => <code {...props} className="bg-icu-surface text-icu-amber px-1.5 py-0.5 rounded text-sm font-mono" />,
  pre: (props) => <pre {...props} className="bg-icu-surface border border-icu-border rounded-lg p-4 overflow-x-auto mb-4" />,
  table: (props) => <table {...props} className="w-full border-collapse mb-4" />,
  th: (props) => <th {...props} className="border border-icu-border px-4 py-2 bg-icu-surface font-semibold text-left" />,
  td: (props) => <td {...props} className="border border-icu-border px-4 py-2" />,
  a: (props) => <a {...props} className="text-icu-cyan hover:underline" />,
};

export default function PostPage({ frontmatter, mdxSource, prevPost, nextPost }: PostPageProps) {
  return (
    <Layout>
      <Seo {...{
        title: frontmatter.title,
        description: frontmatter.excerpt,
        ogImage: frontmatter.imageUrl,
        ogType: 'article',
        publishedTime: frontmatter.date,
        modifiedTime: frontmatter.reviewedOn,
        section: frontmatter.category,
        tags: frontmatter.tags,
      }} />
      <article className="prose-icu-content">
        <header className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className={`badge-category-${frontmatter.category}`}>{frontmatter.category}</span>
            <span className={`badge-level-${frontmatter.level}`}>{frontmatter.level}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">{frontmatter.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-text-muted text-sm">
            <time dateTime={frontmatter.date}>
              {new Date(frontmatter.date).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {frontmatter.readingMinutes} min de lectura
            </span>
          </div>
        </header>

        {frontmatter.imageUrl && (
          <div className="relative aspect-video w-full rounded-xl overflow-hidden mb-8">
            <Image
              src={frontmatter.imageUrl}
              alt={frontmatter.title}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          </div>
        )}

        <MDXRemote {...mdxSource} components={mdxComponents} />

        {frontmatter.sources?.length && (
          <SourceList sources={frontmatter.sources} reviewedOn={frontmatter.reviewedOn} />
        )}

        <MedicalDisclaimer />

        {(prevPost || nextPost) && (
          <nav className="mt-12 pt-8 border-t border-icu-border" aria-label="Navegación entre posts">
            <div className="flex flex-col md:flex-row justify-between gap-4">
              {prevPost && (
                <Link
                  href={`/${prevPost.slug}`}
                  className="card-surface card-hover border-icu-border p-4 flex-1 text-align-left"
                >
                  <span className="text-icu-cyan text-sm font-medium">← Anterior</span>
                  <h3 className="font-semibold text-text-primary mt-1 line-clamp-2">{prevPost.title}</h3>
                </Link>
              )}
              {nextPost && (
                <Link
                  href={`/${nextPost.slug}`}
                  className="card-surface card-hover border-icu-border p-4 flex-1 text-align-right"
                >
                  <span className="text-icu-cyan text-sm font-medium">Siguiente →</span>
                  <h3 className="font-semibold text-text-primary mt-1 line-clamp-2">{nextPost.title}</h3>
                </Link>
              )}
            </div>
          </nav>
        )}
      </article>
    </Layout>
  );
}

export async function getStaticPaths() {
  const slugs = getAllPostSlugs();
  const paths = slugs.map((slug) => ({
    params: { slug },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }: { params: { slug: string } }) {
  const { frontmatter, mdxSource } = await getPostBySlug(params.slug);
  const allPosts = getAllPostSummaries();
  const currentIndex = allPosts.findIndex((p) => p.slug === params.slug);

  const prevPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  // Get reading minutes from the full post
  const fullPost = allPosts.find((p) => p.slug === params.slug);
  const readingMinutes = fullPost?.readingMinutes ?? 1;

  return {
    props: {
      frontmatter: { ...frontmatter, readingMinutes },
      mdxSource,
      prevPost,
      nextPost,
    },
  };
}
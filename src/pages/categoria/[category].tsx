import { GetStaticProps, GetStaticPaths } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { PostCategory, PostSummary } from '@/utilities/types';
import { getAllPostSummaries, getPostsByCategory } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import CategoryFilter from '@/components/CategoryFilter';

interface CategoryPageProps {
  category: PostCategory;
  posts: PostSummary[];
}

const CATEGORY_LABELS: Record<PostCategory, string> = {
  glosario: 'Glosario',
  registro: 'Registro',
  farmacologia: 'Farmacología',
  procedimientos: 'Procedimientos',
  seguridad: 'Seguridad',
};

const CATEGORY_DESCRIPTIONS: Record<PostCategory, string> = {
  glosario: 'Definiciones y siglas esenciales para el pase de guardia y la comunicación en UCI.',
  registro: 'Plantillas y estándares para el registro clínico estructurado.',
  farmacologia: 'Guías de dosificación, compatibilidad y protocolos de infusión continua.',
  procedimientos: 'Técnicas paso a paso para procedimientos invasivos y de rutina.',
  seguridad: 'Protocolos de prevención, listas de verificación y manejo de eventos adversos.',
};

export default function CategoryPage({ category, posts }: CategoryPageProps) {
  const label = CATEGORY_LABELS[category];
  const description = CATEGORY_DESCRIPTIONS[category];

  return (
    <>
      <Head>
        <title>{label} | Blog UCI</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={`${label} | Blog UCI`} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
      </Head>

      <section className="mb-12" aria-labelledby="category-heading">
        <header className="mb-8">
          <nav className="flex items-center gap-2 text-sm text-text-muted mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-icu-cyan transition-colors">Inicio</Link>
            <span aria-hidden="true">/</span>
            <span className="text-text-primary" aria-current="page">{label}</span>
          </nav>
          <h1 id="category-heading" className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            {label}
          </h1>
          <p className="text-lg text-text-secondary max-w-3xl">{description}</p>
        </header>

        <CategoryFilter posts={posts} currentCategory={category} />
      </section>

      <section aria-labelledby="posts-heading">
        <h2 id="posts-heading" className="sr-only">Artículos de {label}</h2>
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="card-surface p-12 text-center">
            <svg className="w-16 h-16 mx-auto text-icu-border mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-xl font-semibold text-text-primary mb-2">No hay artículos en esta categoría</h3>
            <p className="text-text-secondary">Pronto publicaremos contenido en {label.toLowerCase()}.</p>
            <Link href="/" className="mt-4 inline-block btn-secondary">
              Volver al inicio
            </Link>
          </div>
        )}
      </section>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const categories: PostCategory[] = ['glosario', 'registro', 'farmacologia', 'procedimientos', 'seguridad'];
  const paths = categories.map((category) => ({
    params: { category },
  }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<CategoryPageProps> = async ({ params }) => {
  const category = params?.category as PostCategory;
  const posts = getPostsByCategory(category);

  return {
    props: {
      category,
      posts,
    },
  };
};
import { GetStaticProps } from 'next';
import Head from 'next/head';
import { PostSummary } from '@/utilities/types';
import { getAllPostSummaries } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import CategoryFilter from '@/components/CategoryFilter';

interface HomeProps {
  posts: PostSummary[];
}

export default function Home({ posts }: HomeProps) {
  const featuredPost = posts[0];
  const regularPosts = posts.slice(1);

  return (
    <>
      <Head>
        <title>Blog UCI | Recursos para Terapia Intensiva</title>
        <meta name="description" content="Blog educativo sobre terapia intensiva: procedimientos, farmacología, seguridad del paciente y glosario clínico. Contenido basado en guías actuales para profesionales de UCI." />
        <meta property="og:title" content="Blog UCI | Recursos para Terapia Intensiva" />
        <meta property="og:description" content="Blog educativo sobre terapia intensiva: procedimientos, farmacología, seguridad del paciente y glosario clínico." />
        <meta property="og:type" content="website" />
        {featuredPost?.imageUrl && (
          <meta property="og:image" content={featuredPost.imageUrl} />
        )}
      </Head>

      <section className="mb-12" aria-labelledby="hero-heading">
        <header className="text-center mb-10">
          <h1 id="hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-4 bg-gradient-to-r from-icu-cyan via-text-primary to-icu-lime bg-clip-text text-transparent animate-pulse-glow">
            Blog UCI
          </h1>
          <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Recursos educativos para profesionales de terapia intensiva. Procedimientos, farmacología, seguridad y glosario clínico basados en guías actuales.
          </p>
        </header>

        <CategoryFilter posts={posts} />
      </section>

      {featuredPost && (
        <section className="mb-12" aria-labelledby="featured-heading">
          <h2 id="featured-heading" className="sr-only">Artículo destacado</h2>
          <PostCard post={featuredPost} featured />
        </section>
      )}

      <section aria-labelledby="posts-heading">
        <h2 id="posts-heading" className="text-2xl font-semibold text-text-primary mb-6">Todos los artículos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
          {regularPosts.length === 0 && (
            <div className="col-span-full text-center py-12 text-text-muted">
              No hay artículos publicados aún.
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const posts = getAllPostSummaries();

  return {
    props: {
      posts,
    },
  };
};
import Image from 'next/image';
import Link from 'next/link';
import { PostSummary } from '@/utilities/types';

interface PostCardProps {
  post: PostSummary;
  featured?: boolean;
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const categoryClasses: Record<string, string> = {
    glosario: 'badge-category-glosario',
    registro: 'badge-category-registro',
    farmacologia: 'badge-category-farmacologia',
    procedimientos: 'badge-category-procedimientos',
    seguridad: 'badge-category-seguridad',
  };

  const levelClasses: Record<string, string> = {
    estudiante: 'badge-level-estudiante',
    colega: 'badge-level-colega',
  };

  return (
    <article className={`card-surface card-hover ${featured ? 'col-span-1 md:col-span-2' : ''} overflow-hidden flex flex-col`}>
      {post.imageUrl && (
        <Link href={`/${post.slug}`} aria-label={post.title}>
          <div className="relative aspect-video w-full overflow-hidden">
            <Image
              src={post.imageUrl}
              alt=""
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
              sizes="100vw"
            />
          </div>
        </Link>
      )}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex flex-wrap gap-2 mb-3">
          <span className={categoryClasses[post.category] || 'badge'}>
            {post.category}
          </span>
          <span className={levelClasses[post.level] || 'badge'}>
            {post.level}
          </span>
        </div>
        <Link href={`/${post.slug}`} className="block">
          <h2 className="text-xl font-semibold text-text-primary mb-2 line-clamp-2 hover:text-icu-cyan transition-colors">
            {post.title}
          </h2>
        </Link>
        <p className="text-text-secondary text-sm mb-4 line-clamp-3 flex-1">
          {post.excerpt}
        </p>
        <div className="flex items-center gap-4 text-text-muted text-xs border-t border-icu-border pt-4">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString('es-ES', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {post.readingMinutes} min
          </span>
        </div>
      </div>
    </article>
  );
}
import Link from 'next/link';
import { PostCategory, PostSummary } from '@/utilities/types';

interface CategoryFilterProps {
  posts: PostSummary[];
  currentCategory?: PostCategory;
}

const CATEGORIES: { value: PostCategory; label: string }[] = [
  { value: 'glosario', label: 'Glosario' },
  { value: 'registro', label: 'Registro' },
  { value: 'farmacologia', label: 'Farmacología' },
  { value: 'procedimientos', label: 'Procedimientos' },
  { value: 'seguridad', label: 'Seguridad' },
];

const categoryColors: Record<PostCategory, string> = {
  glosario: 'border-icu-cyan/30 text-icu-cyan hover:bg-icu-cyan/10',
  registro: 'border-icu-lime/30 text-icu-lime hover:bg-icu-lime/10',
  farmacologia: 'border-icu-amber/30 text-icu-amber hover:bg-icu-amber/10',
  procedimientos: 'border-sky-500/30 text-sky-400 hover:bg-sky-500/10',
  seguridad: 'border-icu-crimson/30 text-icu-crimson hover:bg-icu-crimson/10',
};

export default function CategoryFilter({ posts, currentCategory }: CategoryFilterProps) {
  const counts = CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat.value] = posts.filter((p) => p.category === cat.value).length;
      return acc;
    },
    {} as Record<PostCategory, number>
  );

  return (
    <nav aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
      <Link
        href="/"
        className={`chip ${currentCategory ? '' : 'chip-active'}`}
        aria-current={currentCategory ? undefined : 'page'}
      >
        Todas <span className="text-text-muted">({posts.length})</span>
      </Link>
      {CATEGORIES.map((cat) => (
        <Link
          key={cat.value}
          href={`/categoria/${cat.value}`}
          className={`chip ${currentCategory === cat.value ? 'chip-active' : ''} ${categoryColors[cat.value]}`}
          aria-current={currentCategory === cat.value ? 'page' : undefined}
        >
          {cat.label}
          <span className="text-text-muted">({counts[cat.value]})</span>
        </Link>
      ))}
    </nav>
  );
}
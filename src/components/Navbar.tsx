import Link from 'next/link';
import { PostCategory } from '@/utilities/types';

const CATEGORIES: { value: PostCategory; label: string }[] = [
  { value: 'glosario', label: 'Glosario' },
  { value: 'registro', label: 'Registro' },
  { value: 'farmacologia', label: 'Farmacología' },
  { value: 'procedimientos', label: 'Procedimientos' },
  { value: 'seguridad', label: 'Seguridad' },
];

export default function Navbar() {
  return (
    <header className="border-b border-icu-border bg-icu-surface/80 backdrop-blur-sm sticky top-0 z-40">
      <nav className="container mx-auto px-4" aria-label="Navegación principal">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold text-icu-cyan hover:text-icu-cyan/80 transition-colors" aria-label="Inicio - Blog UCI">
            UCI Blog
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-text-secondary hover:text-text-primary transition-colors text-sm font-medium">
              Inicio
            </Link>
            <Link href="/farmacos" className="text-text-secondary hover:text-text-primary transition-colors text-sm font-medium">
              Fármacos
            </Link>
            <div className="relative group" role="menubar">
              <button
                className="text-text-secondary hover:text-text-primary transition-colors text-sm font-medium flex items-center gap-1"
                aria-haspopup="true"
                aria-expanded="false"
                aria-label="Categorías"
              >
                Categorías
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 card-surface border-icu-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2" role="menu">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.value}
                    href={`/categoria/${cat.value}`}
                    className="block px-4 py-2 text-text-secondary hover:text-icu-cyan hover:bg-icu-cyan/5 transition-colors text-sm"
                    role="menuitem"
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/glosario" className="text-text-secondary hover:text-text-primary transition-colors text-sm font-medium">
              Glosario
            </Link>
          </div>

          <div className="md:hidden">
            <button
              className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-icu-border transition-colors"
              aria-label="Menú"
              aria-expanded="false"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>
    </header>
  );
}
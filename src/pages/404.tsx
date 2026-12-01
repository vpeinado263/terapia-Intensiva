import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="mb-8">
        <svg className="w-24 h-24 mx-auto text-icu-border" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h1 className="text-6xl font-bold text-icu-cyan mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-text-primary mb-4">Página no encontrada</h2>
      <p className="text-text-secondary max-w-md mb-8">
        Lo sentimos, no pudimos encontrar la página que buscas. Puede que se haya movido o que la URL sea incorrecta.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/" className="btn-primary">
          Volver al inicio
        </Link>
        <Link href="/categoria/glosario" className="btn-secondary">
          Explorar el glosario
        </Link>
      </div>
    </div>
  );
}
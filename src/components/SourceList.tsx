import { ReactNode } from 'react';

interface SourceListProps {
  sources?: string[];
  reviewedOn: string;
  children?: ReactNode;
}

export default function SourceList({ sources, reviewedOn, children }: SourceListProps) {
  if (!sources?.length && !children) return null;

  return (
    <section className="card-surface border-icu-amber/30 border-l-4 bg-icu-amber/5 p-4 my-6" aria-labelledby="sources-heading">
      <div className="flex gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-icu-amber/20 flex items-center justify-center text-icu-amber" aria-hidden="true">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <div className="flex-1">
          <h4 id="sources-heading" className="font-semibold text-icu-amber mb-3 flex items-center gap-2">
            Fuentes
            <time dateTime={reviewedOn} className="text-text-muted text-sm font-normal">
              (Última revisión: {new Date(reviewedOn).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })})
            </time>
          </h4>
          {children || (
            <ul className="space-y-1 text-text-secondary text-sm" role="list">
              {sources?.map((source, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-icu-border">•</span>
                  <span>{source}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
import { ReactNode } from 'react';

interface ChecklistItem {
  label: string;
  description?: string;
  completed?: boolean;
}

interface ChecklistProps {
  items: ChecklistItem[];
  title?: string;
}

export default function Checklist({ items, title }: ChecklistProps) {
  return (
    <div className="card-surface border-icu-border/50 p-5 my-6">
      {title && <h4 className="font-semibold text-text-primary mb-4 flex items-center gap-2">{title}</h4>}
      <ul className="space-y-3" role="list">
        {items.map((item, index) => (
          <li key={index} className="flex gap-3 items-start">
            <span
              className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center ${
                item.completed
                  ? 'border-icu-lime bg-icu-lime/20 text-icu-lime'
                  : 'border-icu-border text-transparent'
              }`}
              aria-label={item.completed ? 'Completado' : 'Pendiente'}
            >
              {item.completed && (
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </span>
            <div className="flex-1">
              <span className="font-medium text-text-primary">{item.label}</span>
              {item.description && (
                <p className="text-text-secondary text-sm mt-0.5">{item.description}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
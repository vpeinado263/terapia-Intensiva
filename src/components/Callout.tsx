import { ReactNode } from 'react';

type CalloutVariant = 'essential' | 'warning' | 'tip' | 'source';

interface CalloutProps {
  variant: CalloutVariant;
  title?: string;
  children: ReactNode;
  icon?: ReactNode;
}

const variantConfig: Record<CalloutVariant, { bg: string; border: string; text: string; iconBg: string; defaultTitle: string }> = {
  essential: {
    bg: 'bg-icu-cyan/10',
    border: 'border-icu-cyan/30',
    text: 'text-icu-cyan',
    iconBg: 'bg-icu-cyan/20',
    defaultTitle: 'Lo esencial · 1 min',
  },
  warning: {
    bg: 'bg-icu-crimson/10',
    border: 'border-icu-crimson/30',
    text: 'text-icu-crimson',
    iconBg: 'bg-icu-crimson/20',
    defaultTitle: 'Atención',
  },
  tip: {
    bg: 'bg-icu-lime/10',
    border: 'border-icu-lime/30',
    text: 'text-icu-lime',
    iconBg: 'bg-icu-lime/20',
    defaultTitle: 'Consejo',
  },
  source: {
    bg: 'bg-icu-amber/10',
    border: 'border-icu-amber/30',
    text: 'text-icu-amber',
    iconBg: 'bg-icu-amber/20',
    defaultTitle: 'Fuentes',
  },
};

const variantIcons: Record<CalloutVariant, ReactNode> = {
  essential: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  warning: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  tip: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  source: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
};

export default function Callout({ variant, title, children, icon }: CalloutProps) {
  const config = variantConfig[variant];
  const defaultIcon = variantIcons[variant];

  return (
    <aside
      className={`${config.bg} ${config.border} border-l-4 rounded-r-lg p-4 my-6 ${config.text}`}
      role="note"
      aria-label={title || config.defaultTitle}
    >
      <div className="flex gap-3">
        <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${config.iconBg} ${config.text}`}>
          {icon ?? defaultIcon}
        </div>
        <div className="flex-1">
          {(title || config.defaultTitle) && (
            <h4 className="font-semibold mb-1">{title || config.defaultTitle}</h4>
          )}
          <div className="prose prose-sm prose-icu max-w-none">{children}</div>
        </div>
      </div>
    </aside>
  );
}
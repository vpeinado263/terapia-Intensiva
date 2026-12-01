export default function MedicalDisclaimer() {
  return (
    <aside className="card-surface border-icu-crimson/30 border-l-4 bg-icu-crimson/5 p-4 my-6" role="contentinfo">
      <div className="flex gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-icu-crimson/20 flex items-center justify-center text-icu-crimson" aria-hidden="true">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <div>
          <h4 className="font-semibold text-icu-crimson mb-1">Aviso médico</h4>
          <p className="text-text-secondary text-sm">
            Contenido educativo. Adaptar siempre al protocolo de cada servicio y verificar dosis con farmacia.
          </p>
        </div>
      </div>
    </aside>
  );
}
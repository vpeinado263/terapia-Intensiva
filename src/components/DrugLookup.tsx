'use client';

import { useState, useCallback, useEffect } from 'react';
import { DrugInfo, LocalDrugNote, OpenFdaDrugLabel } from '@/utilities/types';
import { getAllDrugNames, searchDrugs, getDrugInfo } from '@/lib/drugsApi';
import MedicalDisclaimer from './MedicalDisclaimer';

interface DrugLookupProps {
  initialDrug?: string;
}

export default function DrugLookup({ initialDrug }: DrugLookupProps) {
  const [query, setQuery] = useState(initialDrug || '');
  const [suggestions, setSuggestions] = useState<LocalDrugNote[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedDrug, setSelectedDrug] = useState<DrugInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'nursing' | 'openfda'>('nursing');
  const [searchError, setSearchError] = useState<string | null>(null);

  useEffect(() => {
    if (query.length >= 2) {
      const results = searchDrugs(query);
      setSuggestions(results);
      setShowSuggestions(results.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [query]);

  const handleSelectDrug = useCallback(async (genericName: string) => {
    setLoading(true);
    setSearchError(null);
    setQuery(genericName);
    setShowSuggestions(false);

    try {
      const drugInfo = await getDrugInfo(genericName);
      setSelectedDrug(drugInfo);
      setActiveTab('nursing');
    } catch {
      setSearchError('Error al cargar la información del fármaco');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialDrug && !selectedDrug) {
      handleSelectDrug(initialDrug);
    }
  }, [initialDrug, selectedDrug, handleSelectDrug]);

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      const results = searchDrugs(query.trim());
      if (results.length === 1) {
        handleSelectDrug(results[0].genericName);
      } else if (results.length > 1) {
        setShowSuggestions(true);
      } else {
        handleSelectDrug(query.trim());
      }
    }
  }, [query, handleSelectDrug]);

  const renderOpenFdaSection = (data: OpenFdaDrugLabel) => (
    <div className="space-y-6" role="tabpanel" id="openfda-panel" aria-labelledby="openfda-tab">
      {data.openfda?.pharm_class_epc?.length && (
        <section className="card-surface p-4">
          <h4 className="font-semibold text-icu-cyan mb-2 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Clasificación farmacológica (EPC)
          </h4>
          <div className="flex flex-wrap gap-2">
            {data.openfda.pharm_class_epc.map((cls, i) => (
              <span key={i} className="badge bg-icu-amber/15 text-icu-amber border-icu-amber/30">
                {cls}
              </span>
            ))}
          </div>
        </section>
      )}

      {data.boxed_warning?.length && (
        <section className="card-surface border-icu-crimson/30 border-l-4 bg-icu-crimson/5 p-4">
          <h4 className="font-semibold text-icu-crimson mb-2 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Advertencia en recuadro (Boxed Warning)
          </h4>
          <ul className="list-disc list-inside text-text-secondary space-y-1">
            {data.boxed_warning.map((w, i) => (
              <li key={i} className="whitespace-pre-wrap">{w}</li>
            ))}
          </ul>
        </section>
      )}

      {data.warnings?.length && (
        <section className="card-surface p-4">
          <h4 className="font-semibold text-icu-amber mb-2 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Advertencias y precauciones
          </h4>
          <ul className="list-disc list-inside text-text-secondary space-y-2">
            {data.warnings.map((w, i) => (
              <li key={i} className="whitespace-pre-wrap text-sm">{w}</li>
            ))}
          </ul>
        </section>
      )}

      {data.contraindications?.length && (
        <section className="card-surface border-icu-crimson/30 border-l-4 bg-icu-crimson/5 p-4">
          <h4 className="font-semibold text-icu-crimson mb-2 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Contraindicaciones
          </h4>
          <ul className="list-disc list-inside text-text-secondary space-y-1">
            {data.contraindications.map((c, i) => (
              <li key={i} className="whitespace-pre-wrap text-sm">{c}</li>
            ))}
          </ul>
        </section>
      )}

      {data.adverse_reactions?.length && (
        <section className="card-surface p-4">
          <h4 className="font-semibold text-icu-lime mb-2 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Reacciones adversas
          </h4>
          <ul className="list-disc list-inside text-text-secondary space-y-1">
            {data.adverse_reactions.map((r, i) => (
              <li key={i} className="whitespace-pre-wrap text-sm">{r}</li>
            ))}
          </ul>
        </section>
      )}

      {data.dosage_and_administration?.length && (
        <section className="card-surface p-4">
          <h4 className="font-semibold text-icu-cyan mb-2 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            Posología y administración
          </h4>
          <ul className="list-disc list-inside text-text-secondary space-y-1">
            {data.dosage_and_administration.map((d, i) => (
              <li key={i} className="whitespace-pre-wrap text-sm">{d}</li>
            ))}
          </ul>
        </section>
      )}

      {!data.warnings?.length && !data.contraindications?.length && !data.adverse_reactions?.length && !data.dosage_and_administration?.length && !data.boxed_warning?.length && (
        <div className="card-surface p-6 text-center text-text-muted">
          <svg className="w-12 h-12 mx-auto text-icu-border mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p>No hay datos oficiales de openFDA disponibles para este fármaco.</p>
          <p className="text-sm mt-1">Los datos mostrados provienen de la base de referencia local de UCI.</p>
        </div>
      )}
    </div>
  );

  const renderNursingSection = (local: LocalDrugNote) => (
    <div className="space-y-6" role="tabpanel" id="nursing-panel" aria-labelledby="nursing-tab">
      <section className="card-surface p-5 border-l-4 border-icu-cyan">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="badge bg-icu-cyan/15 text-icu-cyan border-icu-cyan/30">
            Grupo: {local.pharmacologicGroup}
          </span>
          {local.brandNames.length > 0 && (
            <span className="badge bg-icu-surface border-icu-border text-text-secondary">
              Nombres comerciales: {local.brandNames.join(', ')}
            </span>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <h4 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
              <svg className="w-5 h-5 text-icu-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Uso en UCI
            </h4>
            <p className="text-text-secondary">{local.icuUse}</p>
          </div>

          <div>
            <h4 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
              <svg className="w-5 h-5 text-icu-amber" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              Dilución habitual de referencia
            </h4>
            <p className="text-text-secondary font-mono text-sm bg-icu-bg p-3 rounded border border-icu-border">{local.usualDilution}</p>
          </div>
        </div>
      </section>

      <section className="card-surface p-5 border-l-4 border-icu-lime">
        <h3 className="font-semibold text-text-primary mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-icu-lime" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          Apuntes prácticos de enfermería en UCI
        </h3>
        <ul className="space-y-2">
          {local.nursingConsiderations.map((consideration, i) => (
            <li key={i} className="flex gap-3 text-text-secondary">
              <span className="flex-shrink-0 w-5 h-5 rounded border border-icu-lime/50 flex items-center justify-center text-icu-lime">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span>{consideration}</span>
            </li>
          ))}
        </ul>
      </section>

      {(local.compatibleWith.length > 0 || local.incompatibleWith.length > 0) && (
        <section className="card-surface p-5 border-l-4 border-icu-amber">
          <h3 className="font-semibold text-text-primary mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-icu-amber" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            Compatibilidad en Y-site (referencia)
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {local.compatibleWith.length > 0 && (
              <div>
                <h4 className="font-medium text-icu-lime mb-2 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Compatibles
                </h4>
                <div className="flex flex-wrap gap-2">
                  {local.compatibleWith.map((drug, i) => (
                    <span key={i} className="badge bg-icu-lime/15 text-icu-lime border-icu-lime/30 text-xs">{drug}</span>
                  ))}
                </div>
              </div>
            )}
            {local.incompatibleWith.length > 0 && (
              <div>
                <h4 className="font-medium text-icu-crimson mb-2 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Incompatibles
                </h4>
                <div className="flex flex-wrap gap-2">
                  {local.incompatibleWith.map((drug, i) => (
                    <span key={i} className="badge bg-icu-crimson/15 text-icu-crimson border-icu-crimson/30 text-xs">{drug}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
          <p className="text-text-muted text-xs mt-3">
            <strong>Nota:</strong> Verificar siempre compatibilidad física y química en guía de farmacia del hospital.
            Y-site variable = consultar tabla de compatibilidad específica.
          </p>
        </section>
      )}

      {local.monitoringParameters.length > 0 && (
        <section className="card-surface p-5 border-l-4 border-sky-500">
          <h3 className="font-semibold text-text-primary mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Parámetros de monitorización continua
          </h3>
          <div className="flex flex-wrap gap-2">
            {local.monitoringParameters.map((param, i) => (
              <span key={i} className="badge bg-sky-500/15 text-sky-400 border-sky-500/30">{param}</span>
            ))}
          </div>
        </section>
      )}
    </div>
  );

  const allDrugNames = getAllDrugNames();

  return (
    <section className="card-surface p-6" aria-label="Consulta de fármacos UCI">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-text-primary mb-2">Consulta interactiva de fármacos UCI</h2>
        <p className="text-text-secondary">
          Busca por nombre genérico o selecciona de la lista de fármacos críticos.
          Muestra primero apuntes de enfermería y, debajo, datos oficiales de openFDA.
        </p>
      </header>

      <form onSubmit={handleSearch} className="mb-6" role="search">
        <div className="relative">
          <label htmlFor="drug-search" className="sr-only">Buscar fármaco por nombre genérico</label>
          <input
            id="drug-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => query.length >= 2 && setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            placeholder="Ej: midazolam, fentanilo, noradrenalina..."
            className="w-full px-4 py-3 bg-icu-bg border border-icu-border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-icu-cyan focus:border-transparent transition-all"
            autoComplete="off"
            aria-autocomplete="list"
            aria-controls="drug-suggestions"
          />
          <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          {loading && (
            <span className="absolute right-12 top-1/2 -translate-y-1/2 w-5 h-5 border-2 border-icu-cyan border-t-transparent rounded-full animate-spin" aria-label="Cargando" />
          )}
        </div>

        {showSuggestions && suggestions.length > 0 && (
          <ul id="drug-suggestions" className="absolute z-20 w-full mt-1 card-surface border-icu-border rounded-lg shadow-lg max-h-60 overflow-auto" role="listbox">
            {suggestions.map((drug) => (
              <li key={drug.genericName} role="option" aria-selected={false}>
                <button
                  type="button"
                  onClick={() => handleSelectDrug(drug.genericName)}
                  className="w-full px-4 py-3 text-left hover:bg-icu-cyan/5 hover:text-icu-cyan transition-colors flex items-center gap-3 border-b border-icu-border/50 last:border-0"
                >
                  <span className="font-medium">{drug.genericName}</span>
                  <span className="text-text-muted text-sm">({drug.pharmacologicGroup})</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {searchError && (
          <p className="mt-2 text-sm text-icu-crimson" role="alert">{searchError}</p>
        )}
      </form>

      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Fármacos críticos de acceso rápido">
        {allDrugNames.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => handleSelectDrug(name)}
            disabled={loading}
            className={`chip ${selectedDrug?.local.genericName.toLowerCase() === name.toLowerCase() ? 'chip-active' : ''}`}
            aria-pressed={selectedDrug?.local.genericName.toLowerCase() === name.toLowerCase()}
          >
            {name}
          </button>
        ))}
      </div>

      {selectedDrug && (
        <div className="space-y-6" aria-labelledby="drug-detail-heading">
          <header id="drug-detail-heading" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-icu-border">
            <div>
              <h3 className="text-xl font-bold text-text-primary">{selectedDrug.local.genericName}</h3>
              <p className="text-text-secondary text-sm">{selectedDrug.local.pharmacologicGroup}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`badge ${selectedDrug.source === 'both' ? 'bg-green-500/15 text-green-400 border-green-500/30' : selectedDrug.source === 'openfda' ? 'bg-icu-cyan/15 text-icu-cyan border-icu-cyan/30' : 'bg-icu-amber/15 text-icu-amber border-icu-amber/30'}`}>
                Fuente: {selectedDrug.source === 'both' ? 'Local + openFDA' : selectedDrug.source === 'openfda' ? 'Solo openFDA' : 'Solo base local'}
              </span>
            </div>
          </header>

          <div className="border-b border-icu-border" role="tablist">
            <button
              id="nursing-tab"
              role="tab"
              aria-selected={activeTab === 'nursing'}
              aria-controls="nursing-panel"
              onClick={() => setActiveTab('nursing')}
              className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                activeTab === 'nursing'
                  ? 'border-icu-cyan text-icu-cyan'
                  : 'border-transparent text-text-muted hover:text-text-secondary'
              }`}
            >
              <svg className="inline w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Enfermería UCI
            </button>
            <button
              id="openfda-tab"
              role="tab"
              aria-selected={activeTab === 'openfda'}
              aria-controls="openfda-panel"
              onClick={() => setActiveTab('openfda')}
              className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                activeTab === 'openfda'
                  ? 'border-icu-amber text-icu-amber'
                  : 'border-transparent text-text-muted hover:text-text-secondary'
              }`}
            >
              <svg className="inline w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              openFDA
            </button>
          </div>

          {activeTab === 'nursing' && renderNursingSection(selectedDrug.local)}
          {activeTab === 'openfda' && selectedDrug.openFda && renderOpenFdaSection(selectedDrug.openFda)}
          {activeTab === 'openfda' && !selectedDrug.openFda && (
            <div className="card-surface p-6 text-center text-text-muted" role="tabpanel" id="openfda-panel" aria-labelledby="openfda-tab">
              <svg className="w-12 h-12 mx-auto text-icu-border mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p>No hay datos de openFDA disponibles para <strong>{selectedDrug.local.genericName}</strong>.</p>
              <p className="text-sm mt-1">La información mostrada proviene de la base de referencia local de UCI.</p>
            </div>
          )}

          <MedicalDisclaimer />
        </div>
      )}

      {!selectedDrug && !loading && (
        <div className="text-center py-12 text-text-muted">
          <svg className="w-16 h-16 mx-auto text-icu-border mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-lg font-medium text-text-secondary">Selecciona un fármaco para ver su ficha</p>
          <p className="text-sm mt-1">Escribe el nombre genérico o pulsa uno de los botones de acceso rápido</p>
        </div>
      )}
    </section>
  );
}
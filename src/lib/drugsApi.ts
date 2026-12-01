import { LocalDrugNote, OpenFdaDrugLabel, OpenFdaResponse, DrugInfo } from '@/utilities/types';

export const ICU_DRUGS: Record<string, LocalDrugNote> = {
  midazolam: {
    genericName: 'Midazolam',
    brandNames: ['Dormicum', 'Versed', 'Hipnovel'],
    pharmacologicGroup: 'Benzodiacepina de acción corta',
    icuUse: 'Sedación continua en ventilación mecánica, sedación por procedimientos, estatus epiléptico',
    usualDilution: '50 mg en 50 mL SF 0,9 % o SG 5 % (1 mg/mL). Infusión continua 0,03–0,2 mg/kg/h',
    nursingConsiderations: [
      'Titrar a RASS objetivo; evitar bolos repetidos',
      'Controlar frecuencia respiratoria, SpO2 y presión arterial cada 15–30 min al inicio',
      'Vía central preferida; si periférica, vigilar flebitis',
      'No mezclar con otros fármacos en misma vía (Y-site variable)',
      'Reducir dosis en insuficiencia hepática/renal y ancianos',
      'Riesgo de síndrome de abstinencia tras uso prolongado (>7 días)',
    ],
    compatibleWith: ['Fentanilo', 'Propofol (Y-site variable)', 'Noradrenalina (Y-site variable)'],
    incompatibleWith: [],
    monitoringParameters: ['RASS', 'Frecuencia respiratoria', 'SpO2', 'PA', 'FC', 'Nivel de conciencia'],
  },
  fentanilo: {
    genericName: 'Fentanilo',
    brandNames: ['Fentanest', 'Sublimaze', 'Durogesic (parche)'],
    pharmacologicGroup: 'Opioide sintético potente, acción rápida y corta',
    icuUse: 'Analgesia en ventilación mecánica, sedoanalgesia combinada, procedimientos dolorosos',
    usualDilution: '5 mg en 50 mL SF 0,9 % (100 mcg/mL) o 10 mg en 100 mL (100 mcg/mL). Infusión 0,5–5 mcg/kg/h',
    nursingConsiderations: [
      'Monitorizar depresión respiratoria (FR < 8/min) y rigidez torácica (bolo rápido)',
      'Titrar a escala CPOT/BPS; reducir en ancianos/IR',
      'Vía central preferida; compatible en Y con midazolam, propofol',
      'No interrumpir bruscamente tras uso prolongado (abstinencia)',
      'Naloxona disponible ante sobredosis',
    ],
    compatibleWith: ['Midazolam', 'Propofol', 'Noradrenalina', 'Dexmedetomidina'],
    incompatibleWith: [],
    monitoringParameters: ['CPOT/BPS', 'FR', 'SpO2', 'EtCO2', 'PA', 'FC', 'Sedación (RASS)'],
  },
  remifentanilo: {
    genericName: 'Remifentanilo',
    brandNames: ['Ultiva'],
    pharmacologicGroup: 'Opioide de acción ultracorta, metabolizado por esterasas plasmáticas',
    icuUse: 'Analgesia/sedación en procedimientos breves, intubación, ventilación mecánica corta',
    usualDilution: '5 mg en 50 mL SF 0,9 % (100 mcg/mL). Infusión 0,05–0,5 mcg/kg/min (3–30 mcg/kg/h)',
    nursingConsiderations: [
      'Semivida contexto ~3–10 min; efecto cesa rápido al parar infusión',
      'Riesgo alto de depresión respiratoria y bradicardia; monitor continuo obligatorio',
      'Solo bomba de jeringa; no bolo manual',
      'Transicionar a otro opioide antes de parar si analgesia mantenida',
      'Compatible con propofol, midazolam, noradrenalina en Y-site',
    ],
    compatibleWith: ['Propofol', 'Midazolam', 'Noradrenalina'],
    incompatibleWith: [],
    monitoringParameters: ['FR', 'SpO2', 'EtCO2', 'FC', 'PA', 'Nivel sedación'],
  },
  atracurio: {
    genericName: 'Atracurio (besilato)',
    brandNames: ['Tracrium'],
    pharmacologicGroup: 'Bloqueador neuromuscular no despolarizante, acción intermedia, degradación Hofmann',
    icuUse: 'Relajación muscular para ventilación mecánica, intubación, TAC/RX en paciente inestable',
    usualDilution: '250 mg en 250 mL SF 0,9 % (1 mg/mL) o 100 mg/100 mL. Infusión 5–15 mcg/kg/min (0,3–0,9 mg/kg/h)',
    nursingConsiderations: [
      'Monitorizar TOF (train-of-four) objetivo 1–2 respuestas',
      'No requiere ajuste en insuficiencia renal/hepática (eliminación orgánica)',
      'Puede causar liberación de histamina → hipotensión, rubor; infusionar lento',
      'Compatible en Y con la mayoría de fármacos de UCI',
      'Reversión con sugamadex (preferido) o neostigmina + atropina',
    ],
    compatibleWith: ['Sedantes', 'Opioides', 'Vasopresores', 'Antibióticos'],
    incompatibleWith: [],
    monitoringParameters: ['TOF (cada 30–60 min)', 'FR', 'EtCO2', 'Profundidad bloqueo'],
  },
  rocuronio: {
    genericName: 'Rocuronio',
    brandNames: ['Esmeron', 'Rocuron'],
    pharmacologicGroup: 'Bloqueador neuromuscular no despolarizante, acción intermedia-rápida',
    icuUse: 'Intubación rápida secuencia (dosis 0,6–1,2 mg/kg), mantenimiento ventilación mecánica',
    usualDilution: '100 mg en 100 mL SF 0,9 % (1 mg/mL) para infusión. Bolo intubación: 0,6–1,2 mg/kg EV',
    nursingConsiderations: [
      'Inicio acción ~60–90 s; duración clínica 30–45 min (bolo)',
      'Monitorizar TOF; infusión mantenimiento 0,3–0,6 mg/kg/h',
      'Ajustar en IR (acumulación); preferir atracurio/cisatracurio si IR severa',
      'Reversión: sugamadex 2–4 mg/kg (profundo) o 16 mg/kg (inmediato post-intubación)',
      'Compatible en Y con sedantes, opioides, vasopresores',
    ],
    compatibleWith: ['Sedantes', 'Opioides', 'Vasopresores', 'Sugamadex (separado)'],
    incompatibleWith: [],
    monitoringParameters: ['TOF', 'FR', 'EtCO2', 'Tiempo desde última dosis'],
  },
  propofol: {
    genericName: 'Propofol',
    brandNames: ['Diprivan', 'Propofol-Lipuro', 'Fresofol'],
    pharmacologicGroup: 'Hipnótico IV de acción ultracorta, emulsión lipídica al 1 % o 2 %',
    icuUse: 'Sedación continua en VM (objetivo RASS -2 a 0), inducción anestésica, estado epiléptico refractario',
    usualDilution: '1 % (10 mg/mL) o 2 % (20 mg/mL) listo para usar. Infusión 0,3–4 mg/kg/h (máx 4,5 mg/kg/h periodos cortos)',
    nursingConsiderations: [
      'Contiene lípidos: contar en aporte calórico/grasa (1,1 kcal/mL al 1 %)',
      'Síndrome de infusión por propofol (PRIS) si >4 mg/kg/h >48 h: rabdomiólisis, acidosis, fallo multiorgánico',
      'Hipotensión dosis-dependiente (vasodilatación + depresión miocárdica); tener vasopresor listo',
      'Vía central obligatoria (irritante); cambiar set cada 12 h (lipídico)',
      'No mezclar con otros fármacos en misma vía (emulsión inestable)',
      'Reducir en IC, hipovolemia, ancianos',
    ],
    compatibleWith: ['Opioides (Y-site variable)', 'Midazolam (Y-site variable)', 'Noradrenalina (Y-site variable)'],
    incompatibleWith: ['Sangre', 'Sueros con calcio', 'Otros lipídicos en misma vía'],
    monitoringParameters: ['RASS', 'PA', 'FC', 'FR', 'SpO2', 'Triglicéridos (si >48 h)', 'Aporte calórico lipídico'],
  },
  dexmedetomidina: {
    genericName: 'Dexmedetomidina',
    brandNames: ['Precedex', 'Dexdor'],
    pharmacologicGroup: 'Agonista alfa-2 selectivo, sedación cooperativa sin depresión respiratoria',
    icuUse: 'Sedación ligera-moderada en VM (extubación temprana), delirium, abstinencia alcohol/opioides',
    usualDilution: '200 mcg en 50 mL SF 0,9 % (4 mcg/mL) o 400 mcg/100 mL. Carga 1 mcg/kg 10 min (opcional), mantenimiento 0,2–1,4 mcg/kg/h',
    nursingConsiderations: [
      'No deprime respiración (ventaja clave); pero puede causar bradicardia/hipotensión',
      'Carga opcional: si se da, vigilar bradicardia severa; omitir en inestabilidad hemodinámica',
      'Vía central preferida; si periférica, vigilar extravasación',
      'Titrar a RASS 0 a -2; paciente despertable y cooperador',
      'Reducir en IC, bloqueo AV, hipotensión, BR < 50 lpm',
      'No mezclar con otros fármacos en misma vía',
    ],
    compatibleWith: ['Opioides', 'Midazolam (Y-site)', 'Noradrenalina (Y-site)'],
    incompatibleWith: [],
    monitoringParameters: ['RASS', 'FC', 'PA', 'ECG continuo', 'Nivel conciencia', 'Delirium (CAM-ICU)'],
  },
  noradrenalina: {
    genericName: 'Noradrenalina (Norepinefrina)',
    brandNames: ['Noradrenalina', 'Levophed', 'Norepinephrine'],
    pharmacologicGroup: 'Vasopresor alfa-1 > beta-1, potenciacción inotrópica y vasoconstricción',
    icuUse: 'Vasopresor de primera línea en shock séptico, cardiogénico, anafiláctico; objetivo PA media ≥ 65 mmHg',
    usualDilution: '4 mg en 250 mL SF 0,9 % (16 mcg/mL) o 8 mg/250 mL (32 mcg/mL). Infusión 0,01–3 mcg/kg/min (titrar a PAM)',
    nursingConsiderations: [
      'Vía CENTRAL OBLIGATORIA (riesgo necrosis por extravasación); si periférica temporal, vigilar cada 5–10 min',
      'Titrar en pasos de 0,05 mcg/kg/min; monitor invasivo (catéter arterial) preferido',
      'Controlar diuresis, lactato, perfusión periférica, piel (palidez/necrosis)',
      'No bolo EV (hipertensión severa, arritmias); solo infusión continua',
      'Compatible en Y con sedantes, opioides, insulina, bicarbonato',
      'Flebítis/necrosis si extravasa → ftorentanilo tópico o bloqueo alfa local',
    ],
    compatibleWith: ['Sedantes', 'Opioides', 'Insulina', 'Bicarbonato', 'Dobutamina (línea separada preferida)'],
    incompatibleWith: ['Fenilefrina (misma vía)', 'Vasopresina misma línea sin Y-site verificado'],
    monitoringParameters: ['PAM (invasiva)', 'FC', 'Diuresis', 'Lactato', 'Perfusión periférica', 'PICC/línea central'],
  },
  nitroglicerina: {
    genericName: 'Nitroglicerina (Gliceril trinitrato)',
    brandNames: ['Trinitrina', 'Nitroderm (parche)', 'Nitromint'],
    pharmacologicGroup: 'Donador de NO, venodilatador > arteriolar, reduce pre y poscarga',
    icuUse: 'Edema agudo de pulmón, isquemia miocárdica, hipertensión severa, posoperatorio cirugía cardíaca',
    usualDilution: '50 mg en 250 mL SF 0,9 % (200 mcg/mL) o 25 mg/250 mL (100 mcg/mL). Infusión 5–200 mcg/min (0,1–3 mcg/kg/min)',
    nursingConsiderations: [
      'Adsorción a PVC: usar sets no adsorbentes (poliolefina/vidrio) o jeringa de vidrio',
      'Taquifilia: efecto decrece a las 12–24 h; rotar sitio parche o aumentar dosis',
      'Hipotensión ortostática; evitar bolos; monitor PA continua',
      'Cefalea frecuente; metemoglobinemia rara (dosis altas prolongadas)',
      'Vía central o periférica grande; proteger de luz',
      'Compatible con la mayoría de fármacos de UCI en Y-site',
    ],
    compatibleWith: ['Vasopresores', 'Sedantes', 'Opioides', 'Diuréticos', 'Anticoagulantes'],
    incompatibleWith: ['Sets de PVC estándar (adsorción)'],
    monitoringParameters: ['PA continua', 'FC', 'SpO2', 'Diuresis', 'Sx isquemia', 'Metemoglobinemia (si >24 h)'],
  },
  heparina: {
    genericName: 'Heparina no fraccionada (HNF)',
    brandNames: ['Heparina sódica', 'Calciparina', 'Liquemine'],
    pharmacologicGroup: 'Anticoagulante parenteral, potencia AT-III, acción inmediata, reversible',
    icuUse: 'Tromboprofilaxis (5000 UI SC c/8–12h), TEP/TVP tratamiento, ECMO, CRRT, puente anticoagulación',
    usualDilution: '25 000 UI en 50 mL SF 0,9 % (500 UI/mL) o 25 000 UI/250 mL (100 UI/mL). Bolo 80 UI/kg, infusión 18 UI/kg/h (ajustar a TTPa 1,5–2,5x control)',
    nursingConsiderations: [
      'Monitorizar TTPa cada 6 h hasta estable, luego 24 h; plaquetas cada 24–48 h (HIT)',
      'HIT (trombocitopenia tipo II): suspender si plaquetas caen >50 % o <100 000; confirmar PF4-ELISA',
      'Vía EV (bomba) o SC; no IM (hematoma)',
      'Antídoto: sulfato de protamina 1 mg/100 UI HNF (máx 50 mg EV lento)',
      'Compatible en Y con la mayoría; evitar mezcla con penicilinas, cefalosporinas, bicarbonato',
      'Sangrado mayor: suspender, protamina, concentrados factores/fibrinógeno',
    ],
    compatibleWith: ['Vasopresores', 'Sedantes', 'Opioides', 'Insulina', 'Antibióticos (mayoría)'],
    incompatibleWith: ['Penicilinas', 'Cefalosporinas', 'Bicarbonato', 'Hidrocortisona (misma vía)'],
    monitoringParameters: ['TTPa', 'Plaquetas', 'Hb/Hto', 'Sangrado', 'Signos HIT', 'Tiempo sangrado'],
  },
  enoxaparina: {
    genericName: 'Enoxaparina',
    brandNames: ['Clexane', 'Lovenox', 'Enoxaparina'],
    pharmacologicGroup: 'Heparina de bajo peso molecular (HBPM), anti-Xa > anti-IIa, SC/EV, vida media prolongada',
    icuUse: 'Tromboprofilaxis (40 mg SC/día o 20 mg c/12h), TEP/TVP tratamiento (1 mg/kg c/12h EV/SC), SCA',
    usualDilution: 'Listo para usar jeringa precargada (20, 40, 60, 80, 100 mg). SC: pliegue abdominal, no frotar. EV: 1 mg/kg c/12h',
    nursingConsiderations: [
      'Ajustar en IR (ClCr <30 mL/min): profilaxis 20 mg/día, tratamiento monitorizar anti-Xa',
      'Peso extremo (<50 kg o >120 kg): ajustar por peso y anti-Xa',
      'Monitorizar anti-Xa (pico 4 h post-dosis) en tratamiento, IR, obesidad, embarazo',
      'HIT posible pero menos frecuente que HNF; vigilar plaquetas',
      'No intercambiable 1:1 con HNF; conversión requiere protocolo',
      'Antídoto: protamina (parcial ~60 % anti-IIa); 1 mg/1 mg enoxaparina si <8 h',
    ],
    compatibleWith: ['La mayoría de fármacos UCI (vía SC separada)'],
    incompatibleWith: [],
    monitoringParameters: ['Anti-Xa (pico 4 h)', 'Plaquetas', 'Hb/Hto', 'Función renal (ClCr)', 'Sangrado'],
  },
  clonidina: {
    genericName: 'Clonidina',
    brandNames: ['Catapresan', 'Clonidina', 'Dixarit'],
    pharmacologicGroup: 'Agonista alfa-2 central, simpaticolítico, sedación, analgesia adyuvante',
    icuUse: 'Sedación adyuvante (ahorro opioides/benzodiacepinas), abstinencia opioides/alcohol, hipertensión refractaria',
    usualDilution: '150 mcg en 50 mL SF 0,9 % (3 mcg/mL) o 300 mcg/100 mL. IV: 1–2 mcg/kg bolo, infusión 0,1–1 mcg/kg/h. SC/Transdérmico: parche 0,1–0,3 mg/24h semanal',
    nursingConsiderations: [
      'Rebote hipertensivo al suspender bruscamente: reducir gradualmente 0,1–0,2 mcg/kg/h c/12–24 h',
      'Bradicardia, hipotensión, sequedad boca, sedación; monitorizar FC/PA',
      'Depresión respiratoria mínima (ventaja vs opioides)',
      'Vía central o periférica; parche transdérmico cambiar cada 7 días',
      'No bolo rápido IV (hipertensión transitoria inicial + bradicardia refleja)',
    ],
    compatibleWith: ['Opioides', 'Benzodiacepinas', 'Dexmedetomidina (sinergia alfa-2)', 'Vasopresores'],
    incompatibleWith: [],
    monitoringParameters: ['PA', 'FC', 'RASS', 'Sx abstinencia', 'Rebote hipertensivo al destete'],
  },
  clorhexidina: {
    genericName: 'Clorhexidina gluconato',
    brandNames: ['Hibiscrub', 'Chloraprep', 'Clorhexidina 2 % / 4 %', 'Prevantics'],
    pharmacologicGroup: 'Antiséptico tópico biguanida, bactericida amplio espectro (G+/G-, hongos, virus encapsulados)',
    icuUse: 'Antisepsia cutánea pre-procedimiento (CVC, arterial, traqueostomía), baño diario UCI (prevención BSI), higiene bucal VAP bundle',
    usualDilution: '2 % en alcohol 70 % (solución alcohólica) o 4 % acuosa (jabón). Aplicar 2 min secar, no enjuagar (alcohólica). Baño: toallas 2 % cuerpo entero (excluir cara/genitales)',
    nursingConsiderations: [
      'Ototoxicidad si entra oído medio/perforación timpánica; evitar conducto auditivo',
      'Neurotoxicidad si contacto meninges/CSF; no usar en cirugía neuro abierta sin barrera',
      'Irritación ocular severa; proteger ojos',
      'Incompatibilidad con yodo (inactivación mutua); no mezclar',
      'Resistencia rara; rotar antisépticos si colonización',
      'Secar completamente antes de punción (alcohol inflamable + electrocirugía = riesgo incendio)',
    ],
    compatibleWith: ['Alcohol 70 % (sinergia)'],
    incompatibleWith: ['Povidona yodada', 'Jabones aniónicos', 'Sales de amonio cuaternario'],
    monitoringParameters: ['Integridad cutánea', 'Signos irritación/alergia', 'Colonización cutánea (vigilancia)'],
  },
};

const OPENFDA_BASE_URL = 'https://api.fda.gov/drug/label.json';

export async function fetchDrugFromOpenFDA(genericName: string): Promise<OpenFdaDrugLabel | null> {
  const url = `${OPENFDA_BASE_URL}?search=openfda.generic_name:"${encodeURIComponent(genericName)}"&limit=1`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'UCI-Blog-DrugLookup/1.0',
      },
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error(`OpenFDA API error: ${response.status} ${response.statusText}`);
    }

    const data: OpenFdaResponse = await response.json();

    if (!data.results?.length) return null;

    return data.results[0];
  } catch (error) {
    clearTimeout(timeoutId);

    if (error instanceof Error && error.name === 'AbortError') {
      console.warn(`OpenFDA timeout for ${genericName}`);
      return null;
    }

    console.warn(`OpenFDA fetch failed for ${genericName}:`, error);
    return null;
  }
}

export function getLocalDrug(genericName: string): LocalDrugNote | null {
  const key = genericName.toLowerCase().replace(/\s+/g, '');
  return ICU_DRUGS[key] ?? null;
}

export async function getDrugInfo(genericName: string): Promise<DrugInfo> {
  const local = getLocalDrug(genericName);
  const openFda = await fetchDrugFromOpenFDA(genericName);

  return {
    local: local ?? {
      genericName,
      brandNames: [],
      pharmacologicGroup: 'No disponible en base local',
      icuUse: 'No disponible en base local',
      usualDilution: 'No disponible en base local',
      nursingConsiderations: ['Consultar ficha técnica y guías locales'],
      compatibleWith: [],
      incompatibleWith: [],
      monitoringParameters: [],
    },
    openFda,
    source: local && openFda ? 'both' : local ? 'local' : openFda ? 'openfda' : 'none',
  };
}

export function getAllDrugNames(): string[] {
  return Object.keys(ICU_DRUGS).map((k) => ICU_DRUGS[k].genericName);
}

export function searchDrugs(query: string): LocalDrugNote[] {
  const lower = query.toLowerCase();
  return Object.values(ICU_DRUGS).filter(
    (drug) =>
      drug.genericName.toLowerCase().includes(lower) ||
      drug.brandNames.some((b) => b.toLowerCase().includes(lower)) ||
      drug.pharmacologicGroup.toLowerCase().includes(lower) ||
      drug.icuUse.toLowerCase().includes(lower)
  );
}
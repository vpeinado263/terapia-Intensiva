export type PostCategory = 'glosario' | 'registro' | 'farmacologia' | 'procedimientos' | 'seguridad';

export type PostLevel = 'estudiante' | 'colega';

export interface PostFrontmatter {
  title: string;
  date: string;
  excerpt: string;
  category: PostCategory;
  level: PostLevel;
  tags: string[];
  imageUrl?: string;
  sources?: string[];
  reviewedOn: string;
  draft?: boolean;
}

export interface PostSummary extends PostFrontmatter {
  slug: string;
  readingMinutes: number;
}

export interface Post extends PostFrontmatter {
  slug: string;
  readingMinutes: number;
  content: string;
}

export interface LocalDrugNote {
  genericName: string;
  brandNames: string[];
  pharmacologicGroup: string;
  icuUse: string;
  usualDilution: string;
  nursingConsiderations: string[];
  compatibleWith: string[];
  incompatibleWith: string[];
  monitoringParameters: string[];
}

export interface OpenFdaResponse {
  results: OpenFdaDrugLabel[];
}

export interface OpenFdaDrugLabel {
  openfda?: {
    generic_name?: string[];
    brand_name?: string[];
    pharm_class_epc?: string[];
    pharm_class_moa?: string[];
    route?: string[];
    substance_name?: string[];
  };
  warnings?: string[];
  contraindications?: string[];
  adverse_reactions?: string[];
  dosage_and_administration?: string[];
  boxed_warning?: string[];
  warnings_and_cautions?: string[];
}

export interface DrugInfo {
  local: LocalDrugNote;
  openFda: OpenFdaDrugLabel | null;
  source: 'local' | 'openfda' | 'both' | 'none';
}

export type GlossaryCategory = 'accesos-vasculares' | 'monitoreo-parametros' | 'dispositivos-procedimientos' | 'diagnostico-ambitos-guias';

export interface GlossaryTerm {
  abbreviation: string;
  fullName: string;
  definition: string;
  category: GlossaryCategory;
  clinicalContext?: string;
  relatedTerms?: string[];
  sources?: string[];
}

export interface ClinicalTableResult {
  code: string;
  name: string;
  additionalFields?: Record<string, string>;
}

export interface ClinicalTablesApiResponse {
  total: number;
  codes: string[][];
  additionalFields?: Record<string, string[]>;
}
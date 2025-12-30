
export interface MetaphorSuggestion {
  title: string;
  description: string;
  visualPrompt: string;
}

export enum AppStep {
  IDEEATE = 'ideate',
  SELECT = 'select',
  GENERATE = 'generate',
  RESULT = 'result'
}

export interface GenerationState {
  idea: string;
  suggestions: MetaphorSuggestion[];
  selectedMetaphor: MetaphorSuggestion | null;
  generatedImageUrl: string | null;
  loading: boolean;
  error: string | null;
}

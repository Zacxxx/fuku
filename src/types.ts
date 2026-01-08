export interface FileInfo {
  path: string;
  name: string;
  size: number;
  is_dir: boolean;
  modified?: number;
}

export interface SearchQuery {
  query: string;
  path?: string;
}

export interface CrushProvider {
  id: string;
  name: string;
  provider_type: string;
  base_url: string;
  api_key?: string;
  model_id: string;
  model_name: string;
  context_window?: number;
  max_tokens?: number;
}

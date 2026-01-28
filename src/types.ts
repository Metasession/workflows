export type IDE = 'windsurf' | 'claude-code' | 'cursor' | 'vscode';

export interface WorkflowMeta {
  name: string;
  slug: string;
  description: string;
  category: string;
  file: string;
}

export interface WorkflowRegistry {
  version: string;
  workflows: WorkflowMeta[];
}

export interface IDEConfig {
  name: string;
  displayName: string;
  workflowDir: string;
  configFile?: string;
  supportsSlashCommands: boolean;
  transformWorkflow?: (content: string, meta: WorkflowMeta) => string;
}

export interface InstallResult {
  success: boolean;
  workflow: string;
  ide: IDE;
  path: string;
  error?: string;
}

export interface DetectedIDE {
  ide: IDE;
  configPath: string;
}

import type { IDE, IDEConfig, WorkflowMeta } from './types.js';

/**
 * Transform workflow for VS Code + Copilot
 * Converts to a format compatible with Copilot Chat instructions
 */
function transformForVSCode(content: string, meta: WorkflowMeta): string {
  // VS Code uses .github/copilot-instructions.md or workspace settings
  // We'll create individual workflow files that can be referenced
  return `# ${meta.name}

> **Slash Command**: \`/${meta.slug}\`
> **Category**: ${meta.category}

${content.replace(/^---[\s\S]*?---\n/, '')}
`;
}

/**
 * Transform workflow for Cursor
 * Cursor uses .cursor/rules or .cursorrules file
 */
function transformForCursor(content: string, meta: WorkflowMeta): string {
  // Cursor supports markdown rules files
  return `# ${meta.name}

Use this workflow when the user types \`/${meta.slug}\` or asks about: ${meta.description}

${content.replace(/^---[\s\S]*?---\n/, '')}
`;
}

/**
 * Transform workflow for Claude Code
 * Claude Code uses CLAUDE.md or .claude/commands/
 */
function transformForClaudeCode(content: string, meta: WorkflowMeta): string {
  // Claude Code supports slash commands via .claude/commands/ directory
  return content; // Claude Code uses similar format to Windsurf
}

export const IDE_CONFIGS: Record<IDE, IDEConfig> = {
  windsurf: {
    name: 'windsurf',
    displayName: 'Windsurf',
    workflowDir: '.windsurf/workflows',
    supportsSlashCommands: true,
    // Windsurf uses the native format, no transformation needed
  },
  'claude-code': {
    name: 'claude-code',
    displayName: 'Claude Code',
    workflowDir: '.claude/commands',
    supportsSlashCommands: true,
    transformWorkflow: transformForClaudeCode,
  },
  cursor: {
    name: 'cursor',
    displayName: 'Cursor',
    workflowDir: '.cursor/workflows',
    configFile: '.cursorrules',
    supportsSlashCommands: false, // Cursor uses rules, not slash commands
    transformWorkflow: transformForCursor,
  },
  vscode: {
    name: 'vscode',
    displayName: 'VS Code + Copilot',
    workflowDir: '.github/workflows-copilot',
    configFile: '.github/copilot-instructions.md',
    supportsSlashCommands: false,
    transformWorkflow: transformForVSCode,
  },
};

export function getIDEConfig(ide: IDE): IDEConfig {
  return IDE_CONFIGS[ide];
}

export function getAllIDEs(): IDE[] {
  return Object.keys(IDE_CONFIGS) as IDE[];
}

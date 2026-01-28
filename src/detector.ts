import fs from 'fs-extra';
import path from 'path';
import type { DetectedIDE, IDE } from './types.js';

/**
 * Detect which AI coding assistants are configured in the project
 */
export async function detectIDEs(projectPath: string): Promise<DetectedIDE[]> {
  const detected: DetectedIDE[] = [];

  // Check for Windsurf
  const windsurfPath = path.join(projectPath, '.windsurf');
  if (await fs.pathExists(windsurfPath)) {
    detected.push({ ide: 'windsurf', configPath: windsurfPath });
  }

  // Check for Claude Code
  const claudePath = path.join(projectPath, '.claude');
  const claudeMdPath = path.join(projectPath, 'CLAUDE.md');
  if ((await fs.pathExists(claudePath)) || (await fs.pathExists(claudeMdPath))) {
    detected.push({ ide: 'claude-code', configPath: claudePath });
  }

  // Check for Cursor
  const cursorPath = path.join(projectPath, '.cursor');
  const cursorRulesPath = path.join(projectPath, '.cursorrules');
  if ((await fs.pathExists(cursorPath)) || (await fs.pathExists(cursorRulesPath))) {
    detected.push({ ide: 'cursor', configPath: cursorPath });
  }

  // Check for VS Code
  const vscodePath = path.join(projectPath, '.vscode');
  const githubPath = path.join(projectPath, '.github');
  if ((await fs.pathExists(vscodePath)) || (await fs.pathExists(githubPath))) {
    detected.push({ ide: 'vscode', configPath: githubPath });
  }

  return detected;
}

/**
 * Check if a specific IDE is configured
 */
export async function isIDEConfigured(projectPath: string, ide: IDE): Promise<boolean> {
  const detected = await detectIDEs(projectPath);
  return detected.some((d) => d.ide === ide);
}

/**
 * Get the primary IDE (first detected or user preference)
 */
export async function getPrimaryIDE(projectPath: string): Promise<IDE | null> {
  const detected = await detectIDEs(projectPath);
  if (detected.length === 0) return null;
  
  // Priority: windsurf > claude-code > cursor > vscode
  const priority: IDE[] = ['windsurf', 'claude-code', 'cursor', 'vscode'];
  for (const ide of priority) {
    if (detected.some((d) => d.ide === ide)) {
      return ide;
    }
  }
  
  return detected[0].ide;
}

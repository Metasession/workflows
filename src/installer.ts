import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import type { IDE, InstallResult, WorkflowMeta } from './types.js';
import { getIDEConfig } from './ide-configs.js';
import { getWorkflow, getAllWorkflows } from './registry.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Get the path to bundled workflows
 */
function getWorkflowsPath(): string {
  // In development: ../workflows
  // In production (npm package): ../workflows
  return path.resolve(__dirname, '..', 'workflows');
}

/**
 * Read a workflow file content
 */
async function readWorkflowContent(workflowFile: string): Promise<string> {
  const workflowPath = path.join(getWorkflowsPath(), workflowFile);
  if (!(await fs.pathExists(workflowPath))) {
    throw new Error(`Workflow file not found: ${workflowFile}`);
  }
  return fs.readFile(workflowPath, 'utf-8');
}

/**
 * Install a single workflow for a specific IDE
 */
export async function installWorkflow(
  projectPath: string,
  workflowSlug: string,
  ide: IDE
): Promise<InstallResult> {
  const workflow = getWorkflow(workflowSlug);
  if (!workflow) {
    return {
      success: false,
      workflow: workflowSlug,
      ide,
      path: '',
      error: `Workflow "${workflowSlug}" not found`,
    };
  }

  try {
    const config = getIDEConfig(ide);
    const targetDir = path.join(projectPath, config.workflowDir);
    const targetFile = path.join(targetDir, workflow.file);

    // Ensure directory exists
    await fs.ensureDir(targetDir);

    // Read workflow content
    let content = await readWorkflowContent(workflow.file);

    // Transform if needed for the IDE
    if (config.transformWorkflow) {
      content = config.transformWorkflow(content, workflow);
    }

    // Write workflow file
    await fs.writeFile(targetFile, content, 'utf-8');

    return {
      success: true,
      workflow: workflowSlug,
      ide,
      path: targetFile,
    };
  } catch (error) {
    return {
      success: false,
      workflow: workflowSlug,
      ide,
      path: '',
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

/**
 * Install multiple workflows for a specific IDE
 */
export async function installWorkflows(
  projectPath: string,
  workflowSlugs: string[],
  ide: IDE
): Promise<InstallResult[]> {
  const results: InstallResult[] = [];
  for (const slug of workflowSlugs) {
    const result = await installWorkflow(projectPath, slug, ide);
    results.push(result);
  }
  return results;
}

/**
 * Install all workflows for a specific IDE
 */
export async function installAllWorkflows(
  projectPath: string,
  ide: IDE
): Promise<InstallResult[]> {
  const workflows = getAllWorkflows();
  return installWorkflows(
    projectPath,
    workflows.map((w) => w.slug),
    ide
  );
}

/**
 * Install workflows for multiple IDEs
 */
export async function installWorkflowsForIDEs(
  projectPath: string,
  workflowSlugs: string[],
  ides: IDE[]
): Promise<Map<IDE, InstallResult[]>> {
  const results = new Map<IDE, InstallResult[]>();
  for (const ide of ides) {
    const ideResults = await installWorkflows(projectPath, workflowSlugs, ide);
    results.set(ide, ideResults);
  }
  return results;
}

/**
 * Install README for workflows
 */
export async function installReadme(projectPath: string, ide: IDE): Promise<void> {
  const config = getIDEConfig(ide);
  const targetDir = path.join(projectPath, config.workflowDir);
  const readmePath = path.join(targetDir, 'README.md');

  await fs.ensureDir(targetDir);

  const readmeContent = await readWorkflowContent('README.md');
  await fs.writeFile(readmePath, readmeContent, 'utf-8');
}

/**
 * Check if a workflow is already installed
 */
export async function isWorkflowInstalled(
  projectPath: string,
  workflowSlug: string,
  ide: IDE
): Promise<boolean> {
  const workflow = getWorkflow(workflowSlug);
  if (!workflow) return false;

  const config = getIDEConfig(ide);
  const targetFile = path.join(projectPath, config.workflowDir, workflow.file);
  return fs.pathExists(targetFile);
}

/**
 * Remove a workflow
 */
export async function removeWorkflow(
  projectPath: string,
  workflowSlug: string,
  ide: IDE
): Promise<boolean> {
  const workflow = getWorkflow(workflowSlug);
  if (!workflow) return false;

  const config = getIDEConfig(ide);
  const targetFile = path.join(projectPath, config.workflowDir, workflow.file);

  if (await fs.pathExists(targetFile)) {
    await fs.remove(targetFile);
    return true;
  }
  return false;
}

#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import inquirer from 'inquirer';
import path from 'path';
import {
  getAllWorkflows,
  getWorkflow,
  getWorkflowsByCategory,
  searchWorkflows,
} from './registry.js';
import { getAllIDEs, getIDEConfig } from './ide-configs.js';
import { detectIDEs } from './detector.js';
import {
  installWorkflow,
  installAllWorkflows,
  installReadme,
  isWorkflowInstalled,
  removeWorkflow,
} from './installer.js';
import type { IDE } from './types.js';

const program = new Command();

program
  .name('workflow')
  .description('Install engineering workflows for AI coding assistants')
  .version('1.0.0');

// ============================================================================
// ADD COMMAND
// ============================================================================
program
  .command('add [workflow]')
  .description('Add a workflow to your project')
  .option('-i, --ide <ide>', 'Target IDE (windsurf, claude-code, cursor, vscode)')
  .option('-a, --all', 'Install all workflows')
  .option('--all-ides', 'Install for all detected IDEs')
  .action(async (workflowSlug: string | undefined, options) => {
    const projectPath = process.cwd();
    const spinner = ora();

    try {
      // Determine target IDE(s)
      let targetIDEs: IDE[] = [];

      if (options.ide) {
        const validIDEs = getAllIDEs();
        if (!validIDEs.includes(options.ide)) {
          console.error(
            chalk.red(`Invalid IDE: ${options.ide}. Valid options: ${validIDEs.join(', ')}`)
          );
          process.exit(1);
        }
        targetIDEs = [options.ide as IDE];
      } else if (options.allIdes) {
        targetIDEs = getAllIDEs();
      } else {
        // Auto-detect or prompt
        const detected = await detectIDEs(projectPath);
        if (detected.length === 0) {
          // Prompt user to select
          const { selectedIDEs } = await inquirer.prompt([
            {
              type: 'checkbox',
              name: 'selectedIDEs',
              message: 'No IDE detected. Select target IDE(s):',
              choices: getAllIDEs().map((ide) => ({
                name: getIDEConfig(ide).displayName,
                value: ide,
              })),
              validate: (input: string[]) => input.length > 0 || 'Select at least one IDE',
            },
          ]);
          targetIDEs = selectedIDEs;
        } else if (detected.length === 1) {
          targetIDEs = [detected[0].ide];
          console.log(chalk.dim(`Detected: ${getIDEConfig(detected[0].ide).displayName}`));
        } else {
          // Multiple detected, prompt
          const { selectedIDEs } = await inquirer.prompt([
            {
              type: 'checkbox',
              name: 'selectedIDEs',
              message: 'Multiple IDEs detected. Select target(s):',
              choices: detected.map((d) => ({
                name: getIDEConfig(d.ide).displayName,
                value: d.ide,
                checked: true,
              })),
            },
          ]);
          targetIDEs = selectedIDEs;
        }
      }

      if (targetIDEs.length === 0) {
        console.error(chalk.red('No IDE selected'));
        process.exit(1);
      }

      // Determine workflow(s) to install
      let workflowsToInstall: string[] = [];

      if (options.all) {
        workflowsToInstall = getAllWorkflows().map((w) => w.slug);
        console.log(chalk.cyan(`Installing all ${workflowsToInstall.length} workflows...`));
      } else if (workflowSlug) {
        const workflow = getWorkflow(workflowSlug);
        if (!workflow) {
          // Try fuzzy search
          const matches = searchWorkflows(workflowSlug);
          if (matches.length === 0) {
            console.error(chalk.red(`Workflow "${workflowSlug}" not found`));
            console.log(chalk.dim('Run `workflow list` to see available workflows'));
            process.exit(1);
          } else if (matches.length === 1) {
            workflowsToInstall = [matches[0].slug];
          } else {
            const { selected } = await inquirer.prompt([
              {
                type: 'list',
                name: 'selected',
                message: `Did you mean one of these?`,
                choices: matches.map((m) => ({
                  name: `${m.name} - ${m.description}`,
                  value: m.slug,
                })),
              },
            ]);
            workflowsToInstall = [selected];
          }
        } else {
          workflowsToInstall = [workflowSlug];
        }
      } else {
        // Interactive selection
        const categories = getWorkflowsByCategory();
        const choices: { name: string; value: string }[] = [];

        for (const [category, workflows] of categories) {
          choices.push(new inquirer.Separator(`── ${category} ──`) as any);
          for (const w of workflows) {
            choices.push({
              name: `${w.name} - ${chalk.dim(w.description)}`,
              value: w.slug,
            });
          }
        }

        const { selected } = await inquirer.prompt([
          {
            type: 'checkbox',
            name: 'selected',
            message: 'Select workflows to install:',
            choices,
            pageSize: 20,
            validate: (input: string[]) => input.length > 0 || 'Select at least one workflow',
          },
        ]);
        workflowsToInstall = selected;
      }

      // Install workflows
      let successCount = 0;
      let failCount = 0;

      for (const ide of targetIDEs) {
        const config = getIDEConfig(ide);
        console.log(chalk.cyan(`\n${config.displayName}:`));

        for (const slug of workflowsToInstall) {
          const workflow = getWorkflow(slug)!;
          spinner.start(`Installing ${workflow.name}...`);

          const result = await installWorkflow(projectPath, slug, ide);

          if (result.success) {
            spinner.succeed(chalk.green(`${workflow.name}`));
            successCount++;
          } else {
            spinner.fail(chalk.red(`${workflow.name}: ${result.error}`));
            failCount++;
          }
        }

        // Install README
        spinner.start('Installing README...');
        await installReadme(projectPath, ide);
        spinner.succeed(chalk.green('README'));
      }

      // Summary
      console.log('');
      if (failCount === 0) {
        console.log(
          chalk.green(`✓ Successfully installed ${successCount} workflow(s)`)
        );
      } else {
        console.log(
          chalk.yellow(
            `Installed ${successCount} workflow(s), ${failCount} failed`
          )
        );
      }

      // Show usage hint
      console.log('');
      console.log(chalk.dim('Usage: Type /<workflow-name> in your AI assistant'));
      console.log(chalk.dim('Example: /code-review, /create-github-issue'));
    } catch (error) {
      spinner.fail(chalk.red('Installation failed'));
      console.error(error);
      process.exit(1);
    }
  });

// ============================================================================
// LIST COMMAND
// ============================================================================
program
  .command('list')
  .description('List all available workflows')
  .option('-c, --category <category>', 'Filter by category')
  .option('-s, --search <query>', 'Search workflows')
  .action((options) => {
    let workflows = getAllWorkflows();

    if (options.search) {
      workflows = searchWorkflows(options.search);
      if (workflows.length === 0) {
        console.log(chalk.yellow(`No workflows found matching "${options.search}"`));
        return;
      }
    }

    if (options.category) {
      workflows = workflows.filter(
        (w) => w.category.toLowerCase() === options.category.toLowerCase()
      );
    }

    const categories = new Map<string, typeof workflows>();
    for (const w of workflows) {
      const existing = categories.get(w.category) || [];
      existing.push(w);
      categories.set(w.category, existing);
    }

    console.log(chalk.bold('\n📚 Available Workflows\n'));

    for (const [category, categoryWorkflows] of categories) {
      console.log(chalk.cyan.bold(`${category}`));
      for (const w of categoryWorkflows) {
        console.log(`  ${chalk.green(w.slug.padEnd(30))} ${chalk.dim(w.description)}`);
      }
      console.log('');
    }

    console.log(chalk.dim(`Total: ${workflows.length} workflows`));
    console.log(chalk.dim('\nInstall: npx @metasession/workflows add <workflow-name>'));
  });

// ============================================================================
// INIT COMMAND
// ============================================================================
program
  .command('init')
  .description('Initialize workflows for your project (installs all workflows)')
  .option('-i, --ide <ide>', 'Target IDE')
  .action(async (options) => {
    const projectPath = process.cwd();
    const spinner = ora();

    try {
      let targetIDE: IDE;

      if (options.ide) {
        targetIDE = options.ide as IDE;
      } else {
        const detected = await detectIDEs(projectPath);
        if (detected.length > 0) {
          targetIDE = detected[0].ide;
        } else {
          const { ide } = await inquirer.prompt([
            {
              type: 'list',
              name: 'ide',
              message: 'Select your primary AI coding assistant:',
              choices: getAllIDEs().map((ide) => ({
                name: getIDEConfig(ide).displayName,
                value: ide,
              })),
            },
          ]);
          targetIDE = ide;
        }
      }

      const config = getIDEConfig(targetIDE);
      console.log(chalk.cyan(`\nInitializing workflows for ${config.displayName}...\n`));

      spinner.start('Installing all workflows...');
      const results = await installAllWorkflows(projectPath, targetIDE);

      const success = results.filter((r) => r.success).length;
      const failed = results.filter((r) => !r.success).length;

      spinner.succeed(`Installed ${success} workflows`);

      if (failed > 0) {
        console.log(chalk.yellow(`${failed} workflows failed to install`));
      }

      // Install README
      await installReadme(projectPath, targetIDE);

      console.log('');
      console.log(chalk.green('✓ Workflows initialized successfully!'));
      console.log('');
      console.log(chalk.dim(`Workflows installed to: ${config.workflowDir}/`));
      console.log(chalk.dim('Usage: Type /<workflow-name> in your AI assistant'));
    } catch (error) {
      spinner.fail(chalk.red('Initialization failed'));
      console.error(error);
      process.exit(1);
    }
  });

// ============================================================================
// REMOVE COMMAND
// ============================================================================
program
  .command('remove <workflow>')
  .description('Remove a workflow from your project')
  .option('-i, --ide <ide>', 'Target IDE')
  .action(async (workflowSlug: string, options) => {
    const projectPath = process.cwd();

    const workflow = getWorkflow(workflowSlug);
    if (!workflow) {
      console.error(chalk.red(`Workflow "${workflowSlug}" not found`));
      process.exit(1);
    }

    let targetIDE: IDE;
    if (options.ide) {
      targetIDE = options.ide as IDE;
    } else {
      const detected = await detectIDEs(projectPath);
      if (detected.length === 0) {
        console.error(chalk.red('No IDE detected. Use --ide to specify.'));
        process.exit(1);
      }
      targetIDE = detected[0].ide;
    }

    const removed = await removeWorkflow(projectPath, workflowSlug, targetIDE);
    if (removed) {
      console.log(chalk.green(`✓ Removed ${workflow.name}`));
    } else {
      console.log(chalk.yellow(`Workflow ${workflow.name} was not installed`));
    }
  });

// ============================================================================
// INFO COMMAND
// ============================================================================
program
  .command('info <workflow>')
  .description('Show details about a workflow')
  .action((workflowSlug: string) => {
    const workflow = getWorkflow(workflowSlug);
    if (!workflow) {
      const matches = searchWorkflows(workflowSlug);
      if (matches.length > 0) {
        console.log(chalk.yellow(`Workflow "${workflowSlug}" not found. Did you mean:`));
        for (const m of matches.slice(0, 5)) {
          console.log(`  - ${m.slug}`);
        }
      } else {
        console.error(chalk.red(`Workflow "${workflowSlug}" not found`));
      }
      process.exit(1);
    }

    console.log('');
    console.log(chalk.bold(workflow.name));
    console.log(chalk.dim('─'.repeat(40)));
    console.log(`${chalk.cyan('Slug:')}        ${workflow.slug}`);
    console.log(`${chalk.cyan('Category:')}    ${workflow.category}`);
    console.log(`${chalk.cyan('Description:')} ${workflow.description}`);
    console.log(`${chalk.cyan('File:')}        ${workflow.file}`);
    console.log('');
    console.log(chalk.dim(`Install: npx @metasession/workflows add ${workflow.slug}`));
  });

// ============================================================================
// DETECT COMMAND
// ============================================================================
program
  .command('detect')
  .description('Detect AI coding assistants in your project')
  .action(async () => {
    const projectPath = process.cwd();
    const detected = await detectIDEs(projectPath);

    console.log('');
    console.log(chalk.bold('🔍 Detected AI Coding Assistants\n'));

    if (detected.length === 0) {
      console.log(chalk.yellow('No AI coding assistants detected in this project.'));
      console.log('');
      console.log(chalk.dim('Supported:'));
      for (const ide of getAllIDEs()) {
        const config = getIDEConfig(ide);
        console.log(chalk.dim(`  - ${config.displayName} (${config.workflowDir})`));
      }
    } else {
      for (const d of detected) {
        const config = getIDEConfig(d.ide);
        console.log(chalk.green(`✓ ${config.displayName}`));
        console.log(chalk.dim(`  Config: ${d.configPath}`));
      }
    }
    console.log('');
  });

program.parse();

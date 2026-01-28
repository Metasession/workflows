import type { WorkflowMeta, WorkflowRegistry } from './types.js';

export const WORKFLOW_REGISTRY: WorkflowRegistry = {
  version: '1.0.0',
  workflows: [
    // Ideation & Planning
    {
      name: 'Feature Request',
      slug: 'feature-request',
      description: 'Submit and validate feature requests with business justification',
      category: 'Ideation & Planning',
      file: 'feature-request.md',
    },
    {
      name: 'Technical Spike',
      slug: 'technical-spike',
      description: 'Conduct time-boxed technical investigations',
      category: 'Ideation & Planning',
      file: 'technical-spike.md',
    },
    {
      name: 'Architecture Decision',
      slug: 'architecture-decision',
      description: 'Create Architecture Decision Records (ADRs)',
      category: 'Ideation & Planning',
      file: 'architecture-decision.md',
    },

    // PRD & Design
    {
      name: 'Create PRD',
      slug: 'create-prd',
      description: 'Create comprehensive Product Requirements Documents',
      category: 'PRD & Design',
      file: 'create-prd.md',
    },
    {
      name: 'API Design',
      slug: 'api-design',
      description: 'Design RESTful APIs with security and compliance',
      category: 'PRD & Design',
      file: 'api-design.md',
    },

    // Development
    {
      name: 'Create GitHub Issue',
      slug: 'create-github-issue',
      description: 'Create well-structured GitHub issues',
      category: 'Development',
      file: 'create-github-issue.md',
    },
    {
      name: 'Work on GitHub Issue',
      slug: 'work-on-github-issue',
      description: 'Full workflow from issue to PR',
      category: 'Development',
      file: 'work-on-github-issue.md',
    },
    {
      name: 'Address PR Comments',
      slug: 'address-pull-request-comments',
      description: 'Address code review feedback',
      category: 'Development',
      file: 'address-pull-request-comments.md',
    },
    {
      name: 'Code Review',
      slug: 'code-review',
      description: 'Conduct thorough code reviews',
      category: 'Development',
      file: 'code-review.md',
    },
    {
      name: 'Refactoring',
      slug: 'refactoring',
      description: 'Safely refactor code with proper testing',
      category: 'Development',
      file: 'refactoring.md',
    },

    // Testing
    {
      name: 'Write Unit Tests',
      slug: 'write-unit-tests',
      description: 'Write comprehensive unit tests for changes',
      category: 'Testing',
      file: 'write-unit-tests.md',
    },
    {
      name: 'E2E Testing',
      slug: 'e2e-testing',
      description: 'Write end-to-end tests with Playwright',
      category: 'Testing',
      file: 'e2e-testing.md',
    },

    // Deployment
    {
      name: 'Deploy Staging',
      slug: 'deploy-staging',
      description: 'Deploy to staging environment',
      category: 'Deployment',
      file: 'deploy-staging.md',
    },
    {
      name: 'Deploy Production',
      slug: 'deploy-production',
      description: 'Deploy to production with approvals',
      category: 'Deployment',
      file: 'deploy-production.md',
    },
    {
      name: 'Rollback',
      slug: 'rollback',
      description: 'Execute emergency rollback procedures',
      category: 'Deployment',
      file: 'rollback.md',
    },
    {
      name: 'Hotfix',
      slug: 'hotfix',
      description: 'Deploy emergency hotfixes',
      category: 'Deployment',
      file: 'hotfix.md',
    },

    // Compliance & Security
    {
      name: 'Security Review',
      slug: 'security-review',
      description: 'Conduct OWASP-based security reviews',
      category: 'Compliance & Security',
      file: 'security-review.md',
    },
    {
      name: 'GDPR Compliance',
      slug: 'gdpr-compliance',
      description: 'Ensure GDPR/NDPA compliance',
      category: 'Compliance & Security',
      file: 'gdpr-compliance.md',
    },
    {
      name: 'Accessibility Audit',
      slug: 'accessibility-audit',
      description: 'Conduct WCAG 2.1 AA accessibility audits',
      category: 'Compliance & Security',
      file: 'accessibility-audit.md',
    },

    // Support & Operations
    {
      name: 'Bug Triage',
      slug: 'bug-triage',
      description: 'Triage and prioritize bug reports',
      category: 'Support & Operations',
      file: 'bug-triage.md',
    },
    {
      name: 'Incident Response',
      slug: 'incident-response',
      description: 'Respond to production incidents',
      category: 'Support & Operations',
      file: 'incident-response.md',
    },

    // Documentation
    {
      name: 'Update Docs',
      slug: 'update-docs',
      description: 'Update documentation for code changes',
      category: 'Documentation',
      file: 'update-docs.md',
    },
    {
      name: 'Changelog',
      slug: 'changelog',
      description: 'Generate and maintain changelog entries',
      category: 'Documentation',
      file: 'changelog.md',
    },
    {
      name: 'Release Notes',
      slug: 'release-notes',
      description: 'Create user-friendly release notes',
      category: 'Documentation',
      file: 'release-notes.md',
    },
  ],
};

export function getWorkflow(slug: string): WorkflowMeta | undefined {
  return WORKFLOW_REGISTRY.workflows.find((w) => w.slug === slug);
}

export function getAllWorkflows(): WorkflowMeta[] {
  return WORKFLOW_REGISTRY.workflows;
}

export function getWorkflowsByCategory(): Map<string, WorkflowMeta[]> {
  const categories = new Map<string, WorkflowMeta[]>();
  for (const workflow of WORKFLOW_REGISTRY.workflows) {
    const existing = categories.get(workflow.category) || [];
    existing.push(workflow);
    categories.set(workflow.category, existing);
  }
  return categories;
}

export function searchWorkflows(query: string): WorkflowMeta[] {
  const lowerQuery = query.toLowerCase();
  return WORKFLOW_REGISTRY.workflows.filter(
    (w) =>
      w.name.toLowerCase().includes(lowerQuery) ||
      w.slug.toLowerCase().includes(lowerQuery) ||
      w.description.toLowerCase().includes(lowerQuery) ||
      w.category.toLowerCase().includes(lowerQuery)
  );
}

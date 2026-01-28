# Metasession Engineering Workflows Library

A comprehensive library of reusable workflows for the engineering team, covering the full software development lifecycle from ideation to production support.

## Quick Start

Use workflows by typing `/workflow-name` in Windsurf/Cascade. For example:
- `/create-github-issue` - Create a well-structured GitHub issue
- `/work-on-github-issue` - Work on an issue from start to PR
- `/security-review` - Conduct a security review

---

## Workflow Categories

### 🎯 Ideation & Planning

| Workflow | Command | Description |
|----------|---------|-------------|
| [Feature Request](feature-request.md) | `/feature-request` | Submit and validate feature requests with business justification |
| [Technical Spike](technical-spike.md) | `/technical-spike` | Conduct time-boxed technical investigations |
| [Architecture Decision](architecture-decision.md) | `/architecture-decision` | Create Architecture Decision Records (ADRs) |

### 📋 PRD & Design

| Workflow | Command | Description |
|----------|---------|-------------|
| [Create PRD](create-prd.md) | `/create-prd` | Create comprehensive Product Requirements Documents |
| [API Design](api-design.md) | `/api-design` | Design RESTful APIs with security and compliance |

### 💻 Development

| Workflow | Command | Description |
|----------|---------|-------------|
| [Create GitHub Issue](create-github-issue.md) | `/create-github-issue` | Create well-structured GitHub issues |
| [Work on GitHub Issue](work-on-github-issue.md) | `/work-on-github-issue` | Full workflow from issue to PR |
| [Address PR Comments](address-pull-request-comments.md) | `/address-pull-request-comments` | Address code review feedback |
| [Code Review](code-review.md) | `/code-review` | Conduct thorough code reviews |
| [Refactoring](refactoring.md) | `/refactoring` | Safely refactor code with proper testing |

### 🧪 Testing

| Workflow | Command | Description |
|----------|---------|-------------|
| [Write Unit Tests](write-unit-tests.md) | `/write-unit-tests` | Write comprehensive unit tests for changes |
| [E2E Testing](e2e-testing.md) | `/e2e-testing` | Write end-to-end tests with Playwright |

### 🚀 Deployment

| Workflow | Command | Description |
|----------|---------|-------------|
| [Deploy Staging](deploy-staging.md) | `/deploy-staging` | Deploy to staging environment |
| [Deploy Production](deploy-production.md) | `/deploy-production` | Deploy to production with approvals |
| [Rollback](rollback.md) | `/rollback` | Execute emergency rollback procedures |
| [Hotfix](hotfix.md) | `/hotfix` | Deploy emergency hotfixes |

### 🔒 Compliance & Security

| Workflow | Command | Description |
|----------|---------|-------------|
| [Security Review](security-review.md) | `/security-review` | Conduct OWASP-based security reviews |
| [GDPR Compliance](gdpr-compliance.md) | `/gdpr-compliance` | Ensure GDPR/NDPA compliance |
| [Accessibility Audit](accessibility-audit.md) | `/accessibility-audit` | Conduct WCAG 2.1 AA accessibility audits |

### 🛠️ Support & Operations

| Workflow | Command | Description |
|----------|---------|-------------|
| [Bug Triage](bug-triage.md) | `/bug-triage` | Triage and prioritize bug reports |
| [Incident Response](incident-response.md) | `/incident-response` | Respond to production incidents |

### 📝 Documentation

| Workflow | Command | Description |
|----------|---------|-------------|
| [Update Docs](update-docs.md) | `/update-docs` | Update documentation for code changes |
| [Changelog](changelog.md) | `/changelog` | Generate and maintain changelog entries |
| [Release Notes](release-notes.md) | `/release-notes` | Create user-friendly release notes |

---

## Workflow Lifecycle

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           SOFTWARE DEVELOPMENT LIFECYCLE                      │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  IDEATION          PRD & DESIGN        DEVELOPMENT         TESTING           │
│  ─────────         ───────────         ───────────         ───────           │
│  /feature-request  /create-prd         /create-github-issue /write-unit-tests│
│  /technical-spike  /api-design         /work-on-github-issue /e2e-testing    │
│  /architecture-                        /code-review                          │
│   decision                             /refactoring                          │
│                                                                               │
│  DEPLOYMENT        COMPLIANCE          SUPPORT              DOCUMENTATION    │
│  ──────────        ──────────          ───────              ─────────────    │
│  /deploy-staging   /security-review    /bug-triage          /update-docs     │
│  /deploy-production /gdpr-compliance   /incident-response   /changelog       │
│  /rollback         /accessibility-     /hotfix              /release-notes   │
│  /hotfix            audit                                                    │
│                                                                               │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Common Workflows by Role

### Developer
1. `/work-on-github-issue` - Start working on assigned issue
2. `/write-unit-tests` - Add tests for your changes
3. `/address-pull-request-comments` - Address review feedback

### Tech Lead
1. `/code-review` - Review team PRs
2. `/architecture-decision` - Document technical decisions
3. `/security-review` - Review security-sensitive changes

### Product Manager
1. `/feature-request` - Submit new feature requests
2. `/create-prd` - Create detailed requirements
3. `/release-notes` - Prepare release communications

### DevOps / SRE
1. `/deploy-production` - Production deployments
2. `/incident-response` - Handle production incidents
3. `/rollback` - Emergency rollbacks

### QA Engineer
1. `/e2e-testing` - Write E2E tests
2. `/bug-triage` - Triage reported bugs
3. `/accessibility-audit` - Audit for accessibility

---

## Workflow Standards

### Turbo Commands
Commands marked with `// turbo` can be auto-run by Cascade:
```markdown
// turbo
```bash
npm run test
```
```

### Conventional Commits
All workflows follow conventional commit format:
- `feat(scope): description` - New features
- `fix(scope): description` - Bug fixes
- `docs(scope): description` - Documentation
- `refactor(scope): description` - Refactoring
- `test(scope): description` - Tests

### Branch Naming
- `feature/<ticket>-<description>` - New features
- `bugfix/<ticket>-<description>` - Bug fixes
- `hotfix/<version>-<description>` - Emergency fixes
- `docs/<description>` - Documentation
- `refactor/<description>` - Refactoring

---

## Compliance Integration

All workflows integrate with our compliance requirements:

### GDPR/NDPA
- Data handling workflows include consent checks
- Audit logging requirements documented
- Data retention policies enforced

### Security (OWASP)
- Security review checklist in code review
- Input validation requirements
- Authentication/authorization checks

### Accessibility (WCAG 2.1 AA)
- Accessibility checklist in code review
- Dedicated accessibility audit workflow
- Component accessibility requirements

---

## Contributing

### Adding a New Workflow

1. Create a new `.md` file in this directory
2. Follow the template structure:
   ```markdown
   ---
   description: Brief description for the workflow list
   ---
   
   # Workflow Title
   
   ## Prerequisites
   ## Step 1: ...
   ## Step 2: ...
   ## Quick Reference
   ## Checklist
   ## Best Practices
   ```
3. Add the workflow to this README
4. Test the workflow with `/workflow-name`

### Updating Existing Workflows

1. Make changes to the workflow file
2. Update version/date if significant changes
3. Test the workflow
4. Update README if description changes

---

## Support

- **Questions**: Ask in #engineering-workflows Slack channel
- **Issues**: Create a GitHub issue with `workflow` label
- **Suggestions**: Submit a PR with improvements

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2024-01-28 | Initial workflow library with 20 workflows |

---

*Last updated: January 28, 2024*

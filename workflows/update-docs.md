---
description: Update documentation when code changes affect user-facing or developer documentation
---

# Update Documentation Workflow

This workflow guides you through updating documentation when code changes affect user-facing or developer documentation.

## Prerequisites

- Code changes that affect documentation
- Access to documentation files
- Understanding of what changed

---

## Step 1: Identify Documentation Impact

### 1.1 Documentation Types

| Type | Location | When to Update |
|------|----------|----------------|
| **README** | `README.md` | Setup, installation, quick start changes |
| **API Docs** | `docs/api/` | Endpoint changes, new APIs |
| **User Guides** | `docs/guides/` | Feature changes, new features |
| **Architecture** | `docs/architecture/` | System design changes |
| **ADRs** | `docs/adr/` | Significant decisions |
| **Runbooks** | `docs/runbooks/` | Operational procedures |
| **Code Comments** | Inline | Complex logic changes |

### 1.2 Impact Checklist

- [ ] New feature added → User guide needed
- [ ] API changed → API docs update
- [ ] Setup changed → README update
- [ ] Architecture changed → Architecture docs update
- [ ] New decision → ADR needed
- [ ] New procedure → Runbook needed

---

## Step 2: Review Changed Code

### 2.1 Identify Changes

// turbo
```bash
git diff --name-only develop...HEAD
```

### 2.2 Categorize Changes

```markdown
## Documentation Impact Analysis

### Code Changes
- `<file>`: <what changed>

### Documentation Needed
- [ ] README: <section>
- [ ] API docs: <endpoint>
- [ ] User guide: <feature>
- [ ] Architecture: <component>
```

---

## Step 3: Update README

### 3.1 README Sections

```markdown
# Project Name

## Overview
<Brief description>

## Features
- Feature 1
- Feature 2

## Quick Start
<Getting started in < 5 minutes>

## Installation
<Detailed installation steps>

## Configuration
<Environment variables and config>

## Usage
<How to use the application>

## API Reference
<Link to API docs or brief reference>

## Development
<How to set up for development>

## Testing
<How to run tests>

## Deployment
<How to deploy>

## Contributing
<How to contribute>

## License
<License information>
```

### 3.2 Update Checklist

- [ ] Version numbers updated
- [ ] New features documented
- [ ] Deprecated features marked
- [ ] Environment variables listed
- [ ] Dependencies updated

---

## Step 4: Update API Documentation

### 4.1 API Doc Template

```markdown
# API: <Endpoint Name>

## Overview
<Brief description>

## Endpoint
`<METHOD> /api/<path>`

## Authentication
<Required | Optional | None>

## Request

### Headers
| Header | Required | Description |
|--------|----------|-------------|
| Authorization | Yes | Bearer token |

### Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | string | Yes | Resource ID |

### Body
```json
{
  "field": "value"
}
```

## Response

### Success (200)
```json
{
  "success": true,
  "data": {}
}
```

### Error (400)
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input"
  }
}
```

## Examples

### cURL
```bash
curl -X POST https://api.example.com/api/resource \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"field": "value"}'
```

### JavaScript
```javascript
const response = await fetch('/api/resource', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ field: 'value' })
});
```
```

---

## Step 5: Update User Guides

### 5.1 User Guide Template

```markdown
# <Feature Name>

## Overview
<What this feature does and why it's useful>

## Prerequisites
- <Prerequisite 1>
- <Prerequisite 2>

## Getting Started

### Step 1: <First Step>
<Instructions with screenshots if helpful>

### Step 2: <Second Step>
<Instructions>

## Features

### <Feature 1>
<Description and usage>

### <Feature 2>
<Description and usage>

## Best Practices
- <Best practice 1>
- <Best practice 2>

## Troubleshooting

### <Common Issue 1>
**Problem**: <description>
**Solution**: <fix>

### <Common Issue 2>
**Problem**: <description>
**Solution**: <fix>

## FAQ

### Q: <Question>
A: <Answer>

## Related
- [Related Guide 1](link)
- [Related Guide 2](link)
```

---

## Step 6: Update Code Comments

### 6.1 Function Documentation

```typescript
/**
 * Processes an application through the hiring pipeline.
 * 
 * @param applicationId - The unique identifier of the application
 * @param options - Processing options
 * @param options.notify - Whether to send notifications (default: true)
 * @param options.stage - Target pipeline stage
 * @returns The updated application with new status
 * @throws {ValidationError} If application ID is invalid
 * @throws {NotFoundError} If application doesn't exist
 * 
 * @example
 * ```typescript
 * const result = await processApplication('app-123', {
 *   notify: true,
 *   stage: 'interview'
 * });
 * ```
 */
async function processApplication(
  applicationId: string,
  options: ProcessOptions
): Promise<Application> {
  // Implementation
}
```

### 6.2 Complex Logic Comments

```typescript
// Calculate eligibility score based on weighted criteria
// Formula: (skills * 0.4) + (experience * 0.3) + (education * 0.2) + (location * 0.1)
// Scores are normalized to 0-100 range
const eligibilityScore = calculateWeightedScore(criteria);
```

---

## Step 7: Create/Update Runbooks

### 7.1 Runbook Template

```markdown
# Runbook: <Procedure Name>

## Overview
<What this runbook covers>

## When to Use
<Situations that require this procedure>

## Prerequisites
- [ ] Access to <system>
- [ ] Permissions for <action>

## Procedure

### Step 1: <Step Name>
```bash
<command>
```
**Expected Output**: <what you should see>

### Step 2: <Step Name>
```bash
<command>
```
**Expected Output**: <what you should see>

## Verification
- [ ] <Verification step 1>
- [ ] <Verification step 2>

## Rollback
If something goes wrong:
1. <Rollback step 1>
2. <Rollback step 2>

## Troubleshooting

### Issue: <Problem>
**Solution**: <Fix>

## Contacts
- Primary: <name> - <contact>
- Backup: <name> - <contact>

## History
| Date | Author | Changes |
|------|--------|---------|
| <date> | <name> | Initial version |
```

---

## Step 8: Review Documentation

### 8.1 Documentation Checklist

- [ ] Spelling and grammar checked
- [ ] Code examples tested
- [ ] Links verified
- [ ] Screenshots current
- [ ] Version numbers correct
- [ ] Formatting consistent

### 8.2 Technical Accuracy

- [ ] Commands work as documented
- [ ] API examples return expected results
- [ ] Configuration options are correct
- [ ] Error messages match actual errors

---

## Step 9: Commit Documentation

### 9.1 Commit Message

```bash
git add docs/
git commit -m "docs(<scope>): <description>

- Update <section> for <feature>
- Add examples for <API>
- Fix outdated <reference>

Related to #<issue-number>"
```

### 9.2 Include in Feature PR

Documentation should be part of the feature PR, not a separate PR.

---

## Step 10: Documentation Review

### 10.1 Review Criteria

| Criteria | Check |
|----------|-------|
| Accuracy | Does it match the code? |
| Completeness | Is anything missing? |
| Clarity | Is it easy to understand? |
| Examples | Are examples helpful? |
| Formatting | Is it consistent? |

### 10.2 Request Review

// turbo
```bash
gh pr edit --add-reviewer "<technical-writer>" --add-reviewer "<developer>"
```

---

## Quick Reference

```bash
# Find docs that might need updates
git diff --name-only develop...HEAD | grep -E "\.(ts|tsx)$"

# Check for broken links
npx markdown-link-check docs/**/*.md

# Preview docs locally
npm run docs:dev

# Commit docs with code
git add . && git commit -m "feat(<scope>): <feature>

- Implement <feature>
- Add documentation for <feature>"
```

---

## Documentation Checklist

```markdown
## Documentation Update Checklist

### Analysis
- [ ] Identified affected documentation
- [ ] Reviewed code changes
- [ ] Listed documentation updates needed

### Updates
- [ ] README updated (if needed)
- [ ] API docs updated (if needed)
- [ ] User guides updated (if needed)
- [ ] Code comments updated
- [ ] Runbooks updated (if needed)

### Quality
- [ ] Spelling/grammar checked
- [ ] Examples tested
- [ ] Links verified
- [ ] Screenshots current

### Review
- [ ] Self-review complete
- [ ] Peer review requested
- [ ] Feedback addressed
```

---

## Best Practices

1. **Document as You Code**: Don't leave docs for later
2. **Keep It Simple**: Clear > Clever
3. **Use Examples**: Show, don't just tell
4. **Stay Current**: Outdated docs are worse than no docs
5. **Be Consistent**: Follow existing patterns
6. **Test Examples**: Make sure code samples work
7. **Include Context**: Explain why, not just what
8. **Link Related Docs**: Help readers navigate

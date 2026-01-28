---
description: Create a GitHub issue from a user-provided description, inferring all required fields
---

# Create GitHub Issue

This workflow creates a well-structured GitHub issue based on a description provided by the user. The AI will analyze the context and infer all required fields.

## How to Use

Simply describe what the issue is about. For example:
- "We need to add email notifications when a candidate's application status changes"
- "The filter on the candidates page crashes when selecting multiple values"
- "Update the README with new environment variables"

## Workflow Steps

### Step 1: Analyze User Context

From the user's description, infer and determine:

1. **Issue Type**: Classify as one of:
   - `feature` - New functionality or enhancement
   - `bug` - Something is broken or not working as expected
   - `docs` - Documentation updates needed
   - `refactor` - Code restructuring without functional changes
   - `perf` - Performance improvements needed
   - `chore` - Maintenance, dependencies, tooling

2. **Title**: Create a concise, action-oriented title (max 60 chars)
   - Use imperative mood: "Add...", "Fix...", "Update...", "Refactor..."
   - Be specific about what needs to be done

3. **Description**: Expand on the problem statement including:
   - What is the current behavior/state?
   - What is the desired behavior/state?
   - Why is this needed? (motivation/business value)

4. **Acceptance Criteria**: Define 3-5 specific, testable criteria that define "done"
   - Each criterion should be a checkbox item
   - Be specific and measurable
   - Include edge cases if applicable

5. **Priority**: Assess based on context:
   - `critical` - Production is down, security vulnerability, data loss
   - `high` - Major feature blocker, significant user impact
   - `medium` - Important but not urgent, planned work
   - `low` - Nice to have, minor improvements

6. **Related Files/Components**: Identify affected areas:
   - List specific files, services, or components likely to be modified
   - Reference existing patterns in the codebase

### Step 2: Format the Issue

**Title Format:**
```
[<Type>] <Concise description>
```

Examples:
- `[Feature] Add email notifications for application status changes`
- `[Bug] Fix filter crash when selecting multiple values`
- `[Docs] Update README with new environment variables`

**Body Template:**
```markdown
## Description
<Expanded problem statement with context>

## Type
- [x] <Selected type with emoji>

## Priority
<priority level>

## Context
<Why is this needed? What problem does it solve? Business value?>

## Acceptance Criteria
- [ ] <Specific criterion 1>
- [ ] <Specific criterion 2>
- [ ] <Specific criterion 3>
- [ ] <Specific criterion 4>
- [ ] <Specific criterion 5>

## Technical Details
<Implementation notes, affected files, suggested approach>

### Files/Components Likely Affected
- `<file1>`
- `<file2>`
- `<component>`

## Related Issues
<Link to related issues if mentioned, otherwise "None">

## Additional Notes
<Any other relevant information>
```

### Step 3: Determine Labels

Based on issue type:
| Type | Labels |
|------|--------|
| feature | `enhancement`, `feature` |
| bug | `bug` |
| docs | `documentation` |
| refactor | `refactor`, `tech-debt` |
| perf | `performance` |
| chore | `chore`, `maintenance` |

Add priority label: `priority: <level>`

### Step 4: Create the Issue

// turbo
```bash
gh issue create --title "<title>" --body "<body>" --label "<labels>"
```

### Step 5: Provide Next Steps

After issue creation, output:
```
✅ Issue #<number> created: <url>

📋 Suggested branch name:
   <type>/<issue-number>-<short-kebab-description>

🚀 Next steps:
   1. git checkout develop && git pull origin develop
   2. git checkout -b <branch-name>
   3. Implement the changes
   4. Run tests: npm run test && npm run lint
   5. Create PR: gh pr create --base develop
```

## Example

**User says:**
> "We need to track when users export candidate data for GDPR compliance"

**AI infers:**

1. **Type**: `feature` (new functionality)
2. **Title**: `[Feature] Add audit logging for candidate data exports`
3. **Description**: Track and log all candidate data export operations for GDPR compliance and audit trail requirements.
4. **Acceptance Criteria**:
   - [ ] Log export events with user ID, timestamp, and data scope
   - [ ] Store export logs in audit_logs table
   - [ ] Include export logs in admin audit log viewer
   - [ ] Add data retention policy for export logs (90 days)
   - [ ] Document export logging in compliance documentation
5. **Priority**: `high` (compliance requirement)
6. **Related Files**:
   - `lib/services/auditLogServiceEnhanced.ts`
   - `app/api/data-export/route.ts`
   - `components/admin/AuditLogViewer.tsx`

**Creates issue with:**
```bash
gh issue create \
  --title "[Feature] Add audit logging for candidate data exports" \
  --body "..." \
  --label "enhancement,feature,priority: high"
```

## Best Practices

1. **Be Specific**: Vague descriptions lead to vague issues - ask clarifying questions if needed
2. **Right-Size**: If the scope is too large, suggest breaking into multiple issues
3. **Link Context**: Reference related code, docs, or existing patterns
4. **Testable Criteria**: Every acceptance criterion should be verifiable
5. **Consider Dependencies**: Note if this issue depends on or blocks other work

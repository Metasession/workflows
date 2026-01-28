---
description: Work on a GitHub issue from start to PR - create branch, implement, test, commit, push, and request review
---

# Work on GitHub Issue Workflow

This workflow guides you through taking a GitHub issue, implementing it following the project's Git workflow, and creating a PR for review.

## Prerequisites

- GitHub issue URL provided by user
- Access to the repository
- Latest `develop` branch available
- GitHub CLI (`gh`) installed and authenticated

---

## Step 1: Parse the GitHub Issue

1. Ask the user for the GitHub issue URL if not provided
2. Extract from the issue:
   - **Issue number** (e.g., `#123` or `ATS-123`)
   - **Issue title** (for branch name)
   - **Issue type**: feature, bugfix, or hotfix
   - **Description and acceptance criteria**

---

## Step 2: Assign Yourself to the Issue

Assign the current user to the issue:

// turbo
```bash
gh issue edit <issue-number> --add-assignee @me
```

---

## Step 3: Move Issue to "In Progress" on Project Board

Move the issue to the "In Progress" column:

// turbo
```bash
gh issue edit <issue-number> --add-project "<project-name>" 
gh project item-edit --project-id <project-id> --id <item-id> --field-id <status-field-id> --single-select-option-id <in-progress-option-id>
```

**Alternative using GitHub Projects V2 (recommended):**

```bash
# Get project item ID for the issue
ITEM_ID=$(gh project item-list <project-number> --owner <owner> --format json | jq -r '.items[] | select(.content.number == <issue-number>) | .id')

# Move to "In Progress" status
gh project item-edit --project-id <project-id> --id $ITEM_ID --field-id <status-field-id> --single-select-option-id <in-progress-option-id>
```

**Note:** You may need to configure project IDs and field IDs for your specific project board. Run `gh project list` and `gh project field-list <project-number>` to find these values.

---

## Step 4: Sync with Latest Develop

// turbo
```bash
git fetch origin
git checkout develop
git pull origin develop
```

Ensure you have the latest code before creating a branch.

---

## Step 5: Create Feature/Bugfix Branch

Branch naming convention from GIT_WORKFLOW.md:
- **Feature**: `feature/[ticket-id]-short-description`
- **Bugfix**: `bugfix/[ticket-id]-short-description`
- **Hotfix**: `hotfix/[version]-short-description`

// turbo
```bash
git checkout -b <branch-type>/<ticket-id>-<short-description>
```

Examples:
- `feature/ATS-123-video-interviews`
- `bugfix/ATS-456-filter-crash`

---

## Step 6: Implement the Feature/Fix

1. **Understand requirements** from the issue description
2. **Implement changes** following project conventions:
   - TypeScript strict mode
   - No `any` types
   - Proper error handling
   - Dark mode support for UI
   - Responsive design
3. **Add unit tests** if required:
   - New features should have tests
   - Bug fixes should have regression tests
4. **Update documentation** if needed

---

## Step 7: Run Tests and Linting

// turbo
```bash
npm run lint
```

// turbo
```bash
npm run test
```

// turbo
```bash
npm run build
```

All checks must pass before proceeding.

---

## Step 8: Stage Changes

Review what will be committed:

// turbo
```bash
git status
```

Stage all changes:

// turbo
```bash
git add .
```

Or stage specific files:
```bash
git add <file1> <file2>
```

---

## Step 9: Commit with Conventional Message

Commit message format:
```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types**: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert

**Examples**:

Feature:
```bash
git commit -m "feat(applications): add bulk import with CSV upload

- Implemented CSV parser for candidate data
- Added file matching algorithm for resumes
- Created AddCandidateDialog with bulk import tab

Closes #ATS-123"
```

Bug fix:
```bash
git commit -m "fix(filters): resolve debouncing issue causing API spam

- Increased debounce delay to 500ms
- Added cleanup function to prevent memory leaks

Fixes #ATS-456"
```

---

## Step 10: Push to Remote Branch

// turbo
```bash
git push origin <branch-name>
```

If the branch doesn't exist on remote yet:
```bash
git push -u origin <branch-name>
```

---

## Step 11: Create Pull Request

1. Go to GitHub repository
2. Click "Compare & pull request" or create PR manually
3. Set base branch to `develop`
4. Use PR title in conventional commit format:
   ```
   feat(scope): Short description
   ```

5. Fill PR description template:

```markdown
## Description
Brief description of changes and motivation.

## Type of Change
- [ ] 🚀 New feature
- [ ] 🐛 Bug fix
- [ ] 💥 Breaking change
- [ ] 📝 Documentation update
- [ ] ♻️ Code refactoring
- [ ] ⚡ Performance improvement
- [ ] ✅ Test update

## Related Issues
Closes #<issue-number>

## Changes Made
- Change 1
- Change 2
- Change 3

## Testing
- [ ] Unit tests added/updated
- [ ] Manual testing completed
- [ ] All existing tests pass

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] No console errors or warnings
- [ ] Responsive design verified
- [ ] Dark mode support verified
```

---

## Step 12: Request Reviewers and Assign Yourself to PR

Assign yourself to the PR and add **at least 1 reviewer (maximum 3)**:

// turbo
```bash
gh pr edit --add-assignee "@me"
gh pr edit --add-reviewer "<reviewer-username>"
```

**IMPORTANT:** You MUST add at least 1 reviewer before proceeding. Add up to 3 reviewers for complex changes.

// turbo
```bash
# Add multiple reviewers (recommended for complex PRs)
gh pr edit --add-reviewer "<reviewer1>" --add-reviewer "<reviewer2>"
```

**Review Time SLA**:
- Feature PRs: 24 hours
- Bugfix PRs: 8 hours
- Hotfix PRs: 2 hours

**Recommended reviewers** (customize for your team):
- Tech Lead
- Senior Developer
- Domain Expert (if applicable)

---

## Step 13: Move Issue to "In Review" on Project Board

After the PR is created and **at least 1 reviewer has been assigned**, move the issue to the "In Review" column:

// turbo
```bash
gh project item-edit --project-id <project-id> --id <item-id> --field-id <status-field-id> --single-select-option-id <review-option-id>
```

**Using GitHub Projects V2:**

```bash
# Get project item ID for the issue
ITEM_ID=$(gh project item-list <project-number> --owner <owner> --format json | jq -r '.items[] | select(.content.number == <issue-number>) | .id')

# Move to "Review" status
gh project item-edit --project-id <project-id> --id $ITEM_ID --field-id <status-field-id> --single-select-option-id <review-option-id>
```

**Note:** Configure your project's status field IDs. Common status values:
- `Todo` / `Backlog`
- `In Progress`
- `Review` / `In Review`
- `Done`

---

## Quick Reference Commands

```bash
# 1. Assign yourself and move to In Progress
gh issue edit <issue-number> --add-assignee @me

# 2. Sync and create branch
git fetch origin
git checkout develop
git pull origin develop
git checkout -b feature/<ticket>-<description>

# 3. After implementation - test and commit
npm run lint && npm run test && npm run build
git add .
git commit -m "feat(<scope>): <description>

<body>

Closes #<ticket>"
git push -u origin feature/<ticket>-<description>

# 4. Create PR, assign yourself, and add reviewers (MUST add at least 1, max 3)
gh pr create --base develop --title "feat(<scope>): <description>" --body "Closes #<ticket>"
gh pr edit --add-assignee "@me"
gh pr edit --add-reviewer "<reviewer-username>"
# For multiple reviewers:
# gh pr edit --add-reviewer "<reviewer1>" --add-reviewer "<reviewer2>"

# 5. Move issue to "In Review" column (requires project configuration)
# Run AFTER at least 1 reviewer has been assigned
# gh project item-edit --project-id <id> --id <item-id> --field-id <field-id> --single-select-option-id <in-review-id>
```

---

## Troubleshooting

### Merge Conflicts
```bash
git fetch origin
git rebase origin/develop
# Resolve conflicts
git add .
git rebase --continue
git push --force-with-lease
```

### Tests Failing
1. Check test output for specific failures
2. Fix failing tests
3. Re-run: `npm run test`

### Lint Errors
1. Run `npm run lint` to see errors
2. Fix issues or run `npm run lint:fix` if available
3. Re-stage and commit

---

## Notes

- Keep PRs small (< 500 lines ideally)
- Commit frequently (every 1-2 hours)
- Delete branch after merge
- Never commit secrets or .env files

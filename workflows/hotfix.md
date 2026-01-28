---
description: Deploy an emergency hotfix to production for critical issues
---

# Hotfix Workflow

This workflow guides you through deploying an emergency hotfix to production when a critical issue requires immediate resolution outside the normal release cycle.

## Prerequisites

- Critical production issue identified (P0/P1)
- Hotfix approved by Tech Lead
- Access to production deployment
- Rollback plan ready

---

## Step 1: Assess the Situation

### 1.1 Hotfix Criteria

A hotfix is appropriate when:
- [ ] Production is down or severely degraded
- [ ] Security vulnerability discovered
- [ ] Data corruption or loss occurring
- [ ] Critical business function blocked
- [ ] Cannot wait for normal release cycle

### 1.2 Quick Assessment

```markdown
## Hotfix Assessment

**Issue**: <description>
**Severity**: P0 / P1
**Impact**: <user/business impact>
**Root Cause**: <if known>
**Proposed Fix**: <brief description>
**Risk Level**: Low / Medium / High
**Estimated Time**: <hours>
```

---

## Step 2: Get Approval

### 2.1 Required Approvals

| Severity | Approvers |
|----------|-----------|
| P0 | Tech Lead (verbal OK to start, written after) |
| P1 | Tech Lead |

### 2.2 Document Approval

// turbo
```bash
gh issue create \
  --title "🔥 [HOTFIX] <brief-description>" \
  --body "## Hotfix Request

**Severity**: P<level>
**Issue**: <description>
**Impact**: <impact>

### Proposed Fix
<description of fix>

### Risk Assessment
- **Risk Level**: Low / Medium / High
- **Rollback Plan**: <plan>
- **Testing Plan**: <plan>

### Approvals
- [ ] Tech Lead: @<name>
- [ ] QA (if time permits): @<name>

### Timeline
- Fix Start: $(date)
- Target Deploy: <time>" \
  --label "hotfix,P<level>,urgent"
```

---

## Step 3: Create Hotfix Branch

### 3.1 Branch from Main

// turbo
```bash
git fetch origin
git checkout main
git pull origin main
git checkout -b hotfix/<version>-<short-description>
```

**Naming Convention**: `hotfix/v1.2.1-fix-login-crash`

### 3.2 Verify Starting Point

// turbo
```bash
git log --oneline -3
```

---

## Step 4: Implement Fix

### 4.1 Minimal Change Principle

- Fix ONLY the critical issue
- No refactoring
- No "while we're here" changes
- Smallest possible change

### 4.2 Code the Fix

```typescript
// Document the fix clearly
// HOTFIX: <issue-number> - <brief description>
// This fixes <problem> by <solution>
```

### 4.3 Add Regression Test

```typescript
// tests/__tests__/hotfix-<issue>.test.ts
describe('Hotfix: <issue-number>', () => {
  it('should <expected behavior>', () => {
    // Test that verifies the fix
  });
});
```

---

## Step 5: Test Locally

### 5.1 Run Tests

// turbo
```bash
npm run test
```

// turbo
```bash
npm run lint
```

// turbo
```bash
npm run build
```

### 5.2 Manual Verification

- [ ] Issue is fixed locally
- [ ] No new errors introduced
- [ ] Related functionality works

---

## Step 6: Code Review (Expedited)

### 6.1 Create PR to Main

// turbo
```bash
git add .
git commit -m "hotfix(<scope>): <description>

HOTFIX for <issue-description>

- <change 1>
- <change 2>

Fixes #<issue-number>"
git push -u origin hotfix/<version>-<description>
```

// turbo
```bash
gh pr create \
  --title "🔥 HOTFIX: <description>" \
  --body "## 🔥 HOTFIX

**Issue**: #<issue-number>
**Severity**: P<level>

### Problem
<what was broken>

### Solution
<what this fixes>

### Changes
- <change 1>
- <change 2>

### Testing
- [ ] Unit tests pass
- [ ] Manual testing done
- [ ] Regression test added

### Rollback Plan
<how to rollback if needed>

### Approvals
- [ ] Tech Lead review
- [ ] CI passes

⚠️ **EXPEDITED REVIEW REQUESTED**" \
  --base main \
  --label "hotfix,urgent"
```

### 6.2 Request Expedited Review

// turbo
```bash
gh pr edit --add-reviewer "<tech-lead>"
```

---

## Step 7: Deploy to Production

### 7.1 Merge Hotfix

// turbo
```bash
gh pr merge --squash
```

### 7.2 Tag Release

// turbo
```bash
git checkout main
git pull origin main
git tag -a v<version> -m "Hotfix: <description>"
git push origin v<version>
```

### 7.3 Deploy

```bash
# Vercel auto-deploys on main push
# Or manual deploy:
vercel --prod
```

### 7.4 Monitor Deployment

```bash
# Watch deployment logs
vercel logs --follow

# Check error tracking
# Monitor Sentry/LogRocket for new errors
```

---

## Step 8: Verify Fix

### 8.1 Production Verification

- [ ] Issue is resolved in production
- [ ] No new errors in monitoring
- [ ] User reports stopped
- [ ] Performance normal

### 8.2 Smoke Tests

// turbo
```bash
npx playwright test e2e/smoke/ --project=chromium
```

---

## Step 9: Back-Merge to Develop

### 9.1 Merge Hotfix to Develop

// turbo
```bash
git checkout develop
git pull origin develop
git merge main
git push origin develop
```

### 9.2 Resolve Conflicts (if any)

```bash
# If conflicts exist
git status
# Resolve conflicts
git add .
git commit -m "chore: merge hotfix v<version> to develop"
git push origin develop
```

---

## Step 10: Close Out

### 10.1 Update Issue

// turbo
```bash
gh issue comment <issue-number> --body "## Hotfix Deployed ✅

**Version**: v<version>
**Deployed At**: $(date)
**PR**: #<pr-number>

### Verification
- [x] Production verified
- [x] Monitoring normal
- [x] Back-merged to develop

### Timeline
- Issue Reported: <time>
- Hotfix Started: <time>
- Deployed: <time>
- Total Time: <duration>"

gh issue close <issue-number>
```

### 10.2 Notify Stakeholders

```
✅ HOTFIX DEPLOYED

**Issue**: <description>
**Version**: v<version>
**Status**: Resolved

The critical issue has been fixed and deployed to production.
Please verify on your end.

Post-mortem will be scheduled if needed.
```

### 10.3 Create GitHub Release

// turbo
```bash
gh release create v<version> \
  --title "v<version> - Hotfix" \
  --notes "## Hotfix Release

### Fixed
- <issue description>

### Details
- Issue: #<issue-number>
- PR: #<pr-number>"
```

---

## Quick Reference

```bash
# Create hotfix branch from main
git checkout main && git pull
git checkout -b hotfix/v<version>-<description>

# After fix, push and create PR
git push -u origin hotfix/v<version>-<description>
gh pr create --base main --title "🔥 HOTFIX: <description>"

# After merge, tag and back-merge
git checkout main && git pull
git tag -a v<version> -m "Hotfix: <description>"
git push origin v<version>

# Back-merge to develop
git checkout develop && git pull
git merge main
git push origin develop
```

---

## Hotfix Checklist

```markdown
## Hotfix Checklist

### Preparation
- [ ] Issue assessed as P0/P1
- [ ] Approval obtained
- [ ] Hotfix issue created

### Development
- [ ] Branch from main
- [ ] Minimal fix implemented
- [ ] Regression test added
- [ ] Local tests pass

### Review
- [ ] PR created to main
- [ ] Expedited review requested
- [ ] Review approved
- [ ] CI passes

### Deployment
- [ ] Merged to main
- [ ] Tagged release
- [ ] Deployed to production
- [ ] Production verified

### Cleanup
- [ ] Back-merged to develop
- [ ] Issue closed
- [ ] Stakeholders notified
- [ ] Release notes published
```

---

## Hotfix vs Normal Release

| Aspect | Hotfix | Normal Release |
|--------|--------|----------------|
| Branch from | main | develop |
| Merge to | main (then develop) | develop (then main) |
| Review | Expedited (1 reviewer) | Full (2+ reviewers) |
| Testing | Minimal + smoke | Full test suite |
| Approval | Tech Lead | Standard process |
| Timeline | Hours | Days/weeks |

---

## Best Practices

1. **Keep It Small**: Fix only the critical issue
2. **Test Thoroughly**: Even under pressure, test the fix
3. **Document Everything**: Future you will thank you
4. **Communicate**: Keep stakeholders informed
5. **Back-Merge**: Don't forget to merge to develop
6. **Post-Mortem**: Learn from what caused the hotfix
7. **Don't Panic**: Rushed fixes cause more problems
8. **Have a Rollback Plan**: Always be ready to revert

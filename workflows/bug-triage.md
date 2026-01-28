---
description: Triage and prioritize bug reports for efficient resolution
---

# Bug Triage Workflow

This workflow guides you through triaging bug reports to ensure efficient prioritization, assignment, and resolution.

## Prerequisites

- Bug report received (GitHub issue, support ticket, user feedback)
- Access to the codebase
- Understanding of system architecture

---

## Step 1: Gather Information

### 1.1 Required Information

```markdown
## Bug Report Template

**Summary**: <one-line description>
**Reporter**: <who reported>
**Date Reported**: <date>
**Environment**: Production / Staging / Development

### Steps to Reproduce
1. <step 1>
2. <step 2>
3. <step 3>

### Expected Behavior
<what should happen>

### Actual Behavior
<what actually happens>

### Screenshots/Logs
<attach evidence>

### Browser/Device
- Browser: <name and version>
- OS: <operating system>
- Device: <desktop/mobile>

### Frequency
<always / sometimes / rarely>

### Workaround
<is there a workaround?>
```

### 1.2 Clarify Missing Information

If information is missing, ask:

// turbo
```bash
gh issue comment <issue-number> --body "Thank you for reporting this issue. To help us investigate, could you please provide:

- [ ] Steps to reproduce the issue
- [ ] Expected vs actual behavior
- [ ] Browser and OS version
- [ ] Screenshots or error messages
- [ ] Frequency of occurrence

This will help us prioritize and fix the issue faster."
```

---

## Step 2: Reproduce the Bug

### 2.1 Attempt Reproduction

1. Follow exact steps from report
2. Try in different browsers/devices
3. Check staging vs production
4. Review recent changes

### 2.2 Document Reproduction

```markdown
## Reproduction Results

**Reproduced**: Yes / No / Partially
**Environment**: <where reproduced>
**Additional Observations**: <notes>
```

### 2.3 If Cannot Reproduce

// turbo
```bash
gh issue comment <issue-number> --body "We attempted to reproduce this issue but were unable to. Could you please:

1. Confirm the issue still occurs
2. Provide more detailed steps
3. Share any console errors (F12 → Console)
4. Try in an incognito/private window

We'll keep this issue open and investigate further with additional information."
```

---

## Step 3: Assess Severity

### 3.1 Severity Matrix

| Severity | Criteria | Examples |
|----------|----------|----------|
| **P0 - Critical** | System down, data loss, security | Login broken, data corruption, auth bypass |
| **P1 - High** | Major feature broken, significant impact | Cannot submit applications, payment fails |
| **P2 - Medium** | Feature degraded, workaround exists | Filter not working, slow performance |
| **P3 - Low** | Minor issue, cosmetic | Typo, alignment issue, minor UI glitch |

### 3.2 Impact Assessment

| Factor | Questions |
|--------|-----------|
| **Users Affected** | How many users? All or subset? |
| **Business Impact** | Revenue affected? Reputation risk? |
| **Data Risk** | Data loss or corruption possible? |
| **Workaround** | Can users complete their task another way? |
| **Frequency** | Always happens or intermittent? |

### 3.3 Calculate Priority

```
Priority = Severity × Impact × Frequency

P0: Immediate response (< 1 hour)
P1: Same day (< 8 hours)
P2: This sprint (< 1 week)
P3: Backlog (when capacity allows)
```

---

## Step 4: Categorize the Bug

### 4.1 Bug Categories

| Category | Description |
|----------|-------------|
| **Functional** | Feature doesn't work as expected |
| **Performance** | Slow response, high resource usage |
| **Security** | Vulnerability, auth issue |
| **UI/UX** | Visual, layout, usability |
| **Data** | Incorrect data, corruption |
| **Integration** | Third-party service issue |
| **Regression** | Previously working feature broken |

### 4.2 Affected Component

Identify the affected area:

// turbo
```bash
# Search for related code
git grep -l "<keyword>" --include="*.ts" --include="*.tsx"
```

---

## Step 5: Update Issue

### 5.1 Add Labels

// turbo
```bash
gh issue edit <issue-number> \
  --add-label "bug,P<severity>,<category>,<component>"
```

### 5.2 Update Issue with Triage Results

// turbo
```bash
gh issue comment <issue-number> --body "## Triage Complete

**Severity**: P<level>
**Category**: <category>
**Component**: <component>
**Reproduced**: Yes/No

### Analysis
<brief analysis>

### Affected Code
- \`<file1>\`
- \`<file2>\`

### Proposed Fix
<high-level approach>

### Estimated Effort
<hours/days>

---
Assigned to: @<developer>
Target: <sprint/milestone>"
```

### 5.3 Assign to Developer

// turbo
```bash
gh issue edit <issue-number> --add-assignee "<developer>"
```

---

## Step 6: Create Fix Branch (If Immediate)

For P0/P1 bugs:

// turbo
```bash
git checkout develop
git pull origin develop
git checkout -b bugfix/<issue-number>-<short-description>
```

---

## Step 7: Track Resolution

### 7.1 Update Issue Status

```bash
# Move to In Progress
gh issue edit <issue-number> --add-label "in-progress"

# After fix merged
gh issue close <issue-number> --comment "Fixed in PR #<pr-number>. Deployed to <environment>."
```

### 7.2 Verify Fix

- [ ] Fix deployed to staging
- [ ] Original reporter can verify
- [ ] No regression introduced
- [ ] Deployed to production

---

## Quick Reference

```bash
# View bug issues
gh issue list --label "bug"

# View by severity
gh issue list --label "bug,P0"
gh issue list --label "bug,P1"

# Add triage labels
gh issue edit <number> --add-label "bug,P2,functional,needs-investigation"

# Assign developer
gh issue edit <number> --add-assignee "@developer"

# Close with comment
gh issue close <number> --comment "Fixed in #<pr>"
```

---

## Bug Triage Checklist

```markdown
## Triage Checklist

### Information Gathering
- [ ] Steps to reproduce documented
- [ ] Expected vs actual behavior clear
- [ ] Environment identified
- [ ] Screenshots/logs attached

### Reproduction
- [ ] Attempted to reproduce
- [ ] Reproduction results documented
- [ ] Additional info requested if needed

### Assessment
- [ ] Severity assigned (P0-P3)
- [ ] Category identified
- [ ] Component identified
- [ ] Impact assessed

### Documentation
- [ ] Labels added
- [ ] Triage comment added
- [ ] Developer assigned
- [ ] Milestone/sprint set

### Tracking
- [ ] Status updated
- [ ] Fix verified
- [ ] Issue closed
```

---

## Triage Meeting Template

For regular bug triage meetings:

```markdown
## Bug Triage Meeting - <Date>

### Attendees
- <names>

### New Bugs to Triage
| Issue | Summary | Severity | Assignee |
|-------|---------|----------|----------|
| #123 | <summary> | P? | @? |

### In Progress Bugs
| Issue | Summary | Status | ETA |
|-------|---------|--------|-----|
| #120 | <summary> | <status> | <date> |

### Blocked Bugs
| Issue | Blocker | Action |
|-------|---------|--------|
| #115 | <blocker> | <action> |

### Closed This Week
- #110: <summary>
- #108: <summary>

### Action Items
- [ ] <action> - @<owner>
```

---

## Escalation Path

| Severity | First Response | Escalation |
|----------|----------------|------------|
| P0 | On-call engineer | Tech Lead → Engineering Manager → CTO |
| P1 | Assigned developer | Tech Lead → Engineering Manager |
| P2 | Sprint planning | Tech Lead |
| P3 | Backlog grooming | Product Owner |

---

## Best Practices

1. **Respond Quickly**: Acknowledge bugs within 24 hours
2. **Be Thorough**: Gather all information before assigning
3. **Communicate**: Keep reporter updated on progress
4. **Prioritize Ruthlessly**: Not everything is P0
5. **Track Metrics**: Monitor bug resolution time
6. **Learn**: Identify patterns to prevent future bugs
7. **Test Fixes**: Verify before closing
8. **Document**: Update runbooks for recurring issues

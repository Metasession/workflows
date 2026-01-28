---
description: Conduct a technical spike to research and validate a technical approach before implementation
---

# Technical Spike Workflow

This workflow guides you through conducting a time-boxed technical investigation to reduce uncertainty and validate technical approaches before committing to implementation.

## Prerequisites

- Clear technical question or uncertainty to resolve
- Time-box defined (typically 2-8 hours)
- Access to the codebase and relevant documentation

---

## Step 1: Define the Spike Objective

Clearly articulate:

1. **Question to Answer**: What specific technical question needs resolution?
2. **Success Criteria**: What constitutes a successful spike?
3. **Time Box**: Maximum time to spend (default: 4 hours)
4. **Deliverables**: What artifacts will be produced?

### Spike Types

| Type | Purpose | Typical Duration |
|------|---------|------------------|
| **Feasibility** | Can we do this? | 2-4 hours |
| **Comparison** | Which approach is better? | 4-8 hours |
| **Integration** | How do we integrate with X? | 4-8 hours |
| **Performance** | Will this scale? | 4-8 hours |
| **Security** | Is this approach secure? | 2-4 hours |

---

## Step 2: Create Spike Issue

// turbo
```bash
gh issue create \
  --title "[Spike] <Technical Question>" \
  --body "## Objective
<What are we trying to learn?>

## Background
<Context and why this spike is needed>

## Questions to Answer
- [ ] <Question 1>
- [ ] <Question 2>
- [ ] <Question 3>

## Time Box
<X> hours

## Success Criteria
- <Criterion 1>
- <Criterion 2>

## Deliverables
- [ ] Findings document
- [ ] Proof of concept (if applicable)
- [ ] Recommendation

## Out of Scope
- <What we will NOT investigate>" \
  --label "spike,research,time-boxed"
```

---

## Step 3: Research Phase

### 3.1 Gather Information

// turbo
```bash
# Search codebase for related patterns
git grep -n "<pattern>" --include="*.ts" --include="*.tsx"
```

// turbo
```bash
# Check existing documentation
find docs/ -name "*.md" -exec grep -l "<keyword>" {} \;
```

### 3.2 External Research

Document sources consulted:
- Official documentation
- GitHub issues/discussions
- Stack Overflow solutions
- Blog posts and tutorials
- Vendor documentation

### 3.3 Analyze Existing Patterns

Look for similar implementations in the codebase:

```bash
# Find similar service patterns
ls -la lib/services/

# Find similar component patterns
ls -la components/

# Check for existing integrations
grep -r "import.*from" --include="*.ts" | grep "<library>"
```

---

## Step 4: Prototype (If Applicable)

Create a minimal proof of concept:

### 4.1 Create Spike Branch

// turbo
```bash
git checkout develop
git pull origin develop
git checkout -b spike/<spike-name>
```

### 4.2 Implement Minimal POC

Guidelines:
- Focus on answering the question, not production quality
- Use comments to document findings
- Keep changes isolated and reversible
- Document what works and what doesn't

### 4.3 Test the Approach

// turbo
```bash
# Run relevant tests
npm run test -- --testPathPattern="<related-tests>"
```

---

## Step 5: Document Findings

Create a findings document:

```markdown
# Spike: <Technical Question>

## Summary
<One paragraph summary of findings>

## Questions Answered

### Q1: <Question>
**Answer**: <Detailed answer>
**Evidence**: <How we validated this>

### Q2: <Question>
**Answer**: <Detailed answer>
**Evidence**: <How we validated this>

## Options Evaluated

### Option A: <Name>
**Pros**:
- Pro 1
- Pro 2

**Cons**:
- Con 1
- Con 2

**Effort**: <Low/Medium/High>
**Risk**: <Low/Medium/High>

### Option B: <Name>
**Pros**:
- Pro 1
- Pro 2

**Cons**:
- Con 1
- Con 2

**Effort**: <Low/Medium/High>
**Risk**: <Low/Medium/High>

## Recommendation
<Recommended approach and rationale>

## Implementation Notes
- <Note 1>
- <Note 2>

## Risks and Mitigations
| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| <Risk 1> | <L/M/H> | <L/M/H> | <Mitigation> |

## Dependencies Identified
- <Dependency 1>
- <Dependency 2>

## Time Spent
<Actual time spent> / <Time box>

## Next Steps
- [ ] <Action 1>
- [ ] <Action 2>

## References
- [Link 1](url)
- [Link 2](url)
```

---

## Step 6: Share Findings

### 6.1 Update the Issue

// turbo
```bash
gh issue comment <issue-number> --body "<findings-summary>"
```

### 6.2 Create Documentation (If Valuable)

If findings are reusable, create permanent documentation:

```bash
# Create architecture decision record
touch docs/adr/ADR-<number>-<title>.md
```

### 6.3 Clean Up

// turbo
```bash
# If POC code is not needed
git checkout develop
git branch -D spike/<spike-name>

# If POC code should be preserved
git push origin spike/<spike-name>
```

---

## Step 7: Close Spike

// turbo
```bash
gh issue close <issue-number> --comment "## Spike Complete

**Recommendation**: <summary>

**Next Steps**:
- Create feature issue: [Link]
- Create ADR: [Link]

**Time Spent**: <X> hours"
```

---

## Quick Reference

```bash
# Create spike issue
gh issue create --title "[Spike] <question>" --label "spike,research"

# Create spike branch
git checkout -b spike/<name>

# Document findings
echo "# Spike Findings" > docs/spikes/SPIKE-<number>.md

# Close spike
gh issue close <number> --comment "Spike complete. Recommendation: <summary>"
```

---

## Best Practices

1. **Respect the Time Box**: Stop when time is up, document what you learned
2. **Document As You Go**: Don't wait until the end to write findings
3. **Focus on the Question**: Avoid scope creep into implementation
4. **Share Early**: If you find a blocker, communicate immediately
5. **Preserve Learnings**: Even failed approaches teach us something
6. **Be Objective**: Present options fairly, let data drive recommendations
7. **Consider Compliance**: Note any security/privacy implications discovered

---

## Spike vs. Implementation

| Spike | Implementation |
|-------|----------------|
| Time-boxed | Scope-based |
| Answers questions | Delivers features |
| POC quality | Production quality |
| Disposable code | Maintainable code |
| Documents options | Commits to approach |
| Reduces uncertainty | Executes plan |

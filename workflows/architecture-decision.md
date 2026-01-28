---
description: Create an Architecture Decision Record (ADR) to document significant technical decisions
---

# Architecture Decision Record (ADR) Workflow

This workflow guides you through creating an Architecture Decision Record to document significant technical decisions, their context, and rationale for future reference.

## Prerequisites

- A significant technical decision that needs documentation
- Understanding of the problem context and constraints
- Stakeholder input on options considered

---

## Step 1: Identify Decision Scope

Determine if an ADR is needed:

### ADR Required For:
- [ ] New technology/framework adoption
- [ ] Database schema design decisions
- [ ] API design patterns
- [ ] Authentication/authorization approach
- [ ] Third-party service integration
- [ ] Breaking changes to existing architecture
- [ ] Security-critical decisions
- [ ] Performance-critical decisions
- [ ] Compliance-related decisions

### ADR NOT Required For:
- Minor refactoring
- Bug fixes
- UI/UX changes (unless architectural)
- Dependency updates (unless major version)

---

## Step 2: Gather Context

Collect information about:

1. **Problem Statement**: What problem are we solving?
2. **Constraints**: What limitations exist?
3. **Requirements**: What must the solution achieve?
4. **Stakeholders**: Who is affected by this decision?
5. **Timeline**: When must this be decided?

---

## Step 3: Evaluate Options

For each option considered:

### Option Analysis Template

| Criteria | Option A | Option B | Option C |
|----------|----------|----------|----------|
| **Complexity** | Low/Med/High | Low/Med/High | Low/Med/High |
| **Performance** | Low/Med/High | Low/Med/High | Low/Med/High |
| **Maintainability** | Low/Med/High | Low/Med/High | Low/Med/High |
| **Security** | Low/Med/High | Low/Med/High | Low/Med/High |
| **Cost** | Low/Med/High | Low/Med/High | Low/Med/High |
| **Team Familiarity** | Low/Med/High | Low/Med/High | Low/Med/High |
| **Compliance** | Yes/No/Partial | Yes/No/Partial | Yes/No/Partial |

---

## Step 4: Create ADR Document

Create the ADR file:

// turbo
```bash
# Get next ADR number
NEXT_NUM=$(ls docs/adr/ 2>/dev/null | grep -oP 'ADR-\K\d+' | sort -n | tail -1 | awk '{print $1+1}')
[ -z "$NEXT_NUM" ] && NEXT_NUM=1
printf -v NEXT_NUM "%03d" $NEXT_NUM
echo "Creating ADR-$NEXT_NUM"
```

Create the ADR with this template:

```markdown
# ADR-<NUMBER>: <Title>

## Status
<Proposed | Accepted | Deprecated | Superseded by ADR-XXX>

## Date
<YYYY-MM-DD>

## Context

### Problem Statement
<What is the issue that we're seeing that is motivating this decision?>

### Constraints
- <Constraint 1>
- <Constraint 2>
- <Constraint 3>

### Requirements
- <Requirement 1>
- <Requirement 2>
- <Requirement 3>

## Decision Drivers

- <Driver 1: e.g., Performance requirements>
- <Driver 2: e.g., Team expertise>
- <Driver 3: e.g., Compliance requirements>
- <Driver 4: e.g., Time to market>

## Considered Options

### Option 1: <Name>
<Description of the option>

**Pros:**
- Pro 1
- Pro 2

**Cons:**
- Con 1
- Con 2

### Option 2: <Name>
<Description of the option>

**Pros:**
- Pro 1
- Pro 2

**Cons:**
- Con 1
- Con 2

### Option 3: <Name>
<Description of the option>

**Pros:**
- Pro 1
- Pro 2

**Cons:**
- Con 1
- Con 2

## Decision

We will use **<chosen option>** because:

1. <Reason 1>
2. <Reason 2>
3. <Reason 3>

## Consequences

### Positive
- <Positive consequence 1>
- <Positive consequence 2>

### Negative
- <Negative consequence 1>
- <Negative consequence 2>

### Risks
| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| <Risk 1> | Low/Med/High | Low/Med/High | <Mitigation strategy> |
| <Risk 2> | Low/Med/High | Low/Med/High | <Mitigation strategy> |

## Compliance Considerations

### GDPR/NDPA
- <Impact on data privacy>
- <Consent requirements>
- <Data retention implications>

### Security
- <Authentication/authorization impact>
- <Data encryption requirements>
- <Audit logging requirements>

### Accessibility
- <WCAG 2.1 compliance impact>

## Implementation Notes

### Migration Path
<How will we transition to this decision?>

### Rollback Plan
<How can we revert if needed?>

### Dependencies
- <Dependency 1>
- <Dependency 2>

## Related Decisions
- ADR-XXX: <Related decision>
- ADR-YYY: <Related decision>

## References
- [Link 1](url)
- [Link 2](url)

## Stakeholders
- **Decision Maker**: <Name>
- **Consulted**: <Names>
- **Informed**: <Names>
```

---

## Step 5: Review Process

### 5.1 Create PR for ADR

// turbo
```bash
git checkout -b docs/adr-<number>-<short-title>
git add docs/adr/ADR-<number>-<title>.md
git commit -m "docs(adr): add ADR-<number> <title>

Document decision for <brief description>"
git push -u origin docs/adr-<number>-<short-title>
```

### 5.2 Request Review

// turbo
```bash
gh pr create \
  --title "docs(adr): ADR-<number> <title>" \
  --body "## Architecture Decision Record

This ADR documents the decision for <brief description>.

### Summary
<One paragraph summary>

### Decision
<Chosen option>

### Reviewers Needed
- [ ] Tech Lead
- [ ] Security (if applicable)
- [ ] Compliance (if applicable)

### Checklist
- [ ] All options documented
- [ ] Pros/cons analyzed
- [ ] Compliance impact assessed
- [ ] Risks identified
- [ ] Migration path defined" \
  --label "documentation,adr,needs-review"
```

---

## Step 6: Finalize ADR

After approval:

1. Update status from `Proposed` to `Accepted`
2. Add acceptance date
3. Merge PR

// turbo
```bash
gh pr merge --squash --delete-branch
```

---

## Step 7: Communicate Decision

// turbo
```bash
gh issue create \
  --title "[ADR] ADR-<number>: <title> - Decision Accepted" \
  --body "## Architecture Decision Accepted

**ADR**: [ADR-<number>](link-to-adr)

**Decision**: <brief summary>

**Effective Date**: <date>

### Impact
<Who/what is affected>

### Action Required
- [ ] <Action 1>
- [ ] <Action 2>

### Questions?
Comment on this issue or reach out to <decision-maker>." \
  --label "announcement,architecture"
```

---

## ADR Lifecycle

```
Proposed → Accepted → [Active]
                   ↓
              Deprecated
                   ↓
            Superseded by ADR-XXX
```

### Superseding an ADR

When a decision is superseded:

1. Update old ADR status: `Superseded by ADR-XXX`
2. Add link to new ADR
3. New ADR should reference the old one

---

## Quick Reference

```bash
# Create ADR directory if needed
mkdir -p docs/adr

# Create new ADR
touch docs/adr/ADR-<number>-<title>.md

# Create PR for review
git checkout -b docs/adr-<number>
git add docs/adr/
git commit -m "docs(adr): add ADR-<number> <title>"
gh pr create --title "docs(adr): ADR-<number> <title>"

# After approval, merge
gh pr merge --squash --delete-branch
```

---

## Best Practices

1. **Be Concise**: ADRs should be readable in 5 minutes
2. **Be Objective**: Present facts, not opinions
3. **Document Context**: Future readers need to understand why
4. **Include Rejected Options**: Learning from what we didn't choose
5. **Update, Don't Delete**: Supersede old ADRs, don't remove them
6. **Link Related Decisions**: ADRs often build on each other
7. **Consider Compliance**: Always assess GDPR/security impact
8. **Define Rollback**: Every decision should be reversible

---

## ADR Index Template

Maintain an index file at `docs/adr/README.md`:

```markdown
# Architecture Decision Records

| ADR | Title | Status | Date |
|-----|-------|--------|------|
| [ADR-001](ADR-001-title.md) | Title | Accepted | 2024-01-15 |
| [ADR-002](ADR-002-title.md) | Title | Accepted | 2024-01-20 |
| [ADR-003](ADR-003-title.md) | Title | Superseded | 2024-02-01 |
```

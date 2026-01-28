---
description: Submit and validate a feature request with business justification and technical feasibility
---

# Feature Request Workflow

This workflow guides you through creating a well-structured feature request that includes business justification, technical feasibility assessment, and compliance considerations.

## Prerequisites

- Clear understanding of the feature need
- Access to the repository
- GitHub CLI (`gh`) installed and authenticated

---

## Step 1: Gather Feature Information

Ask the user for the following (or infer from context):

1. **Feature Name**: Short, descriptive name
2. **Problem Statement**: What problem does this solve?
3. **Target Users**: Who benefits from this feature?
4. **Business Value**: Why is this important to the business?
5. **Success Metrics**: How will we measure success?

---

## Step 2: Assess Technical Feasibility

Analyze the codebase to determine:

1. **Affected Systems**: Which services/components are impacted?
2. **Dependencies**: External APIs, libraries, or services needed?
3. **Data Requirements**: New tables, columns, or data flows?
4. **Integration Points**: How does this connect to existing features?

// turbo
```bash
# Search for related code patterns
git grep -l "<related-keyword>" --include="*.ts" --include="*.tsx"
```

---

## Step 3: Compliance & Security Check

Evaluate compliance requirements:

### GDPR/NDPA Considerations
- [ ] Does this feature collect personal data?
- [ ] Is user consent required?
- [ ] Does this require audit logging?
- [ ] Is data retention policy needed?

### Security Considerations
- [ ] Does this require authentication?
- [ ] Are there authorization/RBAC requirements?
- [ ] Is input validation needed?
- [ ] Are there data encryption requirements?

### Accessibility (WCAG 2.1)
- [ ] Does this add new UI components?
- [ ] Are keyboard navigation requirements met?
- [ ] Is screen reader support needed?

---

## Step 4: Estimate Complexity

Rate the feature on these dimensions:

| Dimension | Low (1) | Medium (2) | High (3) |
|-----------|---------|------------|----------|
| **Development Effort** | < 1 day | 1-3 days | > 3 days |
| **Testing Effort** | Unit tests only | + Integration tests | + E2E tests |
| **Risk Level** | No breaking changes | Minor migrations | Major refactor |
| **Dependencies** | None | Internal only | External APIs |

**Total Score**: Sum of all dimensions
- 4-6: Small feature (1 sprint)
- 7-9: Medium feature (2 sprints)
- 10-12: Large feature (3+ sprints, consider breaking down)

---

## Step 5: Create Feature Request Issue

Format the feature request:

```markdown
## Feature Request: <Feature Name>

### Problem Statement
<What problem does this solve?>

### Proposed Solution
<High-level description of the solution>

### Target Users
<Who benefits from this feature?>

### Business Value
<Why is this important? Include metrics if possible>

### Success Metrics
- [ ] <Metric 1>
- [ ] <Metric 2>
- [ ] <Metric 3>

### Technical Assessment

#### Affected Components
- `<component/service 1>`
- `<component/service 2>`

#### Dependencies
- <Dependency 1>
- <Dependency 2>

#### Data Requirements
- <New table/column/migration needed>

### Compliance Checklist
- [ ] GDPR/NDPA requirements identified
- [ ] Security requirements identified
- [ ] Accessibility requirements identified
- [ ] Audit logging requirements identified

### Complexity Assessment
- **Development Effort**: <Low/Medium/High>
- **Testing Effort**: <Low/Medium/High>
- **Risk Level**: <Low/Medium/High>
- **Dependencies**: <None/Internal/External>
- **Estimated Size**: <Small/Medium/Large>

### Open Questions
- <Question 1>
- <Question 2>

### Out of Scope
- <What this feature will NOT do>
```

// turbo
```bash
gh issue create \
  --title "[Feature Request] <Feature Name>" \
  --body "<formatted-body>" \
  --label "enhancement,feature-request,needs-review"
```

---

## Step 6: Request Stakeholder Review

After creating the issue:

```
✅ Feature Request #<number> created: <url>

📋 Next Steps:
1. Product Owner reviews business value
2. Tech Lead reviews technical feasibility
3. Security team reviews compliance requirements
4. Stakeholders approve or request changes

🏷️ Labels to add after review:
- `approved` - Ready for PRD creation
- `needs-refinement` - Requires more detail
- `deferred` - Not prioritized for current roadmap
```

---

## Step 7: Link to PRD Workflow

Once approved, suggest:

```
🚀 Feature approved! Next step:
Run `/create-prd` to create a detailed Product Requirements Document
```

---

## Quick Reference

```bash
# Create feature request
gh issue create --title "[Feature Request] <name>" --label "enhancement,feature-request"

# Add to project board
gh issue edit <number> --add-project "<project-name>"

# Assign for review
gh issue edit <number> --add-assignee "<product-owner>"
```

---

## Best Practices

1. **Be Specific**: Vague requests lead to scope creep
2. **Include Metrics**: Quantify business value when possible
3. **Consider Edge Cases**: Think about error states and edge cases
4. **Break Down Large Features**: If complexity > 10, split into smaller features
5. **Document Assumptions**: State what you're assuming to be true
6. **Identify Risks**: Call out potential blockers early

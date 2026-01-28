---
description: Create a comprehensive Product Requirements Document (PRD) for a feature or project
---

# Create PRD Workflow

This workflow guides you through creating a comprehensive Product Requirements Document that bridges business requirements with technical implementation.

## Prerequisites

- Approved feature request or project brief
- Access to stakeholder input
- Understanding of user needs and business goals

---

## Step 1: Gather Requirements

Collect information from:

1. **Feature Request Issue**: Link to approved feature request
2. **Stakeholder Interviews**: Key insights from product, design, engineering
3. **User Research**: User feedback, analytics, support tickets
4. **Competitive Analysis**: How competitors solve this problem
5. **Technical Constraints**: Known limitations or dependencies

---

## Step 2: Define the PRD Structure

Create the PRD document:

```markdown
# PRD: <Feature Name>

## Document Info
| Field | Value |
|-------|-------|
| **Author** | <Name> |
| **Created** | <Date> |
| **Last Updated** | <Date> |
| **Status** | Draft / In Review / Approved |
| **Version** | 1.0 |

## Stakeholders
| Role | Name | Responsibility |
|------|------|----------------|
| Product Owner | <Name> | Requirements approval |
| Tech Lead | <Name> | Technical feasibility |
| Design Lead | <Name> | UX/UI design |
| QA Lead | <Name> | Test planning |
| Security | <Name> | Security review |

---

## 1. Executive Summary

### 1.1 Problem Statement
<What problem are we solving? Who has this problem?>

### 1.2 Proposed Solution
<High-level description of the solution>

### 1.3 Success Metrics
| Metric | Current | Target | Measurement Method |
|--------|---------|--------|-------------------|
| <Metric 1> | <Value> | <Value> | <How measured> |
| <Metric 2> | <Value> | <Value> | <How measured> |

### 1.4 Timeline
| Milestone | Target Date |
|-----------|-------------|
| PRD Approval | <Date> |
| Design Complete | <Date> |
| Development Start | <Date> |
| QA Start | <Date> |
| Release | <Date> |

---

## 2. User Stories

### 2.1 Primary User Stories

#### US-001: <Title>
**As a** <user type>
**I want to** <action>
**So that** <benefit>

**Acceptance Criteria:**
- [ ] <Criterion 1>
- [ ] <Criterion 2>
- [ ] <Criterion 3>

**Priority:** Must Have / Should Have / Could Have / Won't Have

#### US-002: <Title>
...

### 2.2 Edge Cases
- <Edge case 1>
- <Edge case 2>

### 2.3 Out of Scope
- <What this feature will NOT do>
- <Future considerations>

---

## 3. Functional Requirements

### 3.1 Core Features

#### FR-001: <Feature Name>
**Description:** <Detailed description>
**User Story:** US-001
**Priority:** P0 / P1 / P2 / P3

**Behavior:**
1. <Step 1>
2. <Step 2>
3. <Step 3>

**Validation Rules:**
- <Rule 1>
- <Rule 2>

**Error Handling:**
- <Error scenario 1>: <Expected behavior>
- <Error scenario 2>: <Expected behavior>

### 3.2 Feature Matrix

| Feature | MVP | V1.1 | V2.0 |
|---------|-----|------|------|
| <Feature 1> | ✅ | ✅ | ✅ |
| <Feature 2> | ❌ | ✅ | ✅ |
| <Feature 3> | ❌ | ❌ | ✅ |

---

## 4. Non-Functional Requirements

### 4.1 Performance
- Page load time: < 2 seconds
- API response time: < 500ms (p95)
- Concurrent users: <number>

### 4.2 Security
- [ ] Authentication required
- [ ] Role-based access control
- [ ] Data encryption at rest
- [ ] Data encryption in transit
- [ ] Audit logging
- [ ] Input validation
- [ ] Rate limiting

### 4.3 Compliance

#### GDPR/NDPA Requirements
- [ ] User consent collection
- [ ] Data subject rights (access, delete, export)
- [ ] Data retention policy
- [ ] Privacy policy updates
- [ ] DPA requirements

#### Accessibility (WCAG 2.1 AA)
- [ ] Keyboard navigation
- [ ] Screen reader support
- [ ] Color contrast (4.5:1)
- [ ] Focus indicators
- [ ] Alt text for images

### 4.4 Scalability
- Expected data volume: <size>
- Growth projection: <rate>
- Scaling strategy: <approach>

### 4.5 Reliability
- Uptime target: 99.9%
- Recovery time objective (RTO): <time>
- Recovery point objective (RPO): <time>

---

## 5. Technical Specifications

### 5.1 Architecture Overview
<High-level architecture diagram or description>

### 5.2 Data Model

#### New Tables/Collections
```sql
-- Example schema
CREATE TABLE <table_name> (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  <column> <type> <constraints>,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### Schema Changes
- <Table>: Add <column> (<type>)
- <Table>: Modify <column> (<change>)

### 5.3 API Design

#### Endpoints
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /api/<resource> | List resources | Required |
| POST | /api/<resource> | Create resource | Required |
| PUT | /api/<resource>/:id | Update resource | Required |
| DELETE | /api/<resource>/:id | Delete resource | Required |

### 5.4 Integration Points
- <External service 1>: <Purpose>
- <External service 2>: <Purpose>

### 5.5 Dependencies
- <Package/Service>: <Version> - <Purpose>

---

## 6. UX/UI Requirements

### 6.1 User Flows
<Link to Figma/design files or describe flows>

### 6.2 Wireframes
<Link to wireframes or embed images>

### 6.3 Design System Components
- <Component 1>: <Usage>
- <Component 2>: <Usage>

### 6.4 Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

---

## 7. Testing Requirements

### 7.1 Test Coverage
| Type | Coverage Target |
|------|-----------------|
| Unit Tests | 100% (services, utils) |
| Integration Tests | 80% |
| E2E Tests | Critical paths |

### 7.2 Test Scenarios
- [ ] <Scenario 1>
- [ ] <Scenario 2>
- [ ] <Scenario 3>

### 7.3 Performance Testing
- Load test: <concurrent users>
- Stress test: <peak load>
- Soak test: <duration>

---

## 8. Release Plan

### 8.1 Feature Flags
- `FEATURE_<name>`: <Description>

### 8.2 Rollout Strategy
- [ ] Internal testing (1%)
- [ ] Beta users (10%)
- [ ] Gradual rollout (25% → 50% → 100%)

### 8.3 Rollback Plan
<How to revert if issues arise>

### 8.4 Documentation Updates
- [ ] User documentation
- [ ] API documentation
- [ ] Internal runbooks

---

## 9. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| <Risk 1> | Low/Med/High | Low/Med/High | <Strategy> |
| <Risk 2> | Low/Med/High | Low/Med/High | <Strategy> |

---

## 10. Open Questions

| Question | Owner | Due Date | Status |
|----------|-------|----------|--------|
| <Question 1> | <Name> | <Date> | Open/Resolved |
| <Question 2> | <Name> | <Date> | Open/Resolved |

---

## 11. Appendix

### A. Glossary
| Term | Definition |
|------|------------|
| <Term 1> | <Definition> |

### B. References
- [Link 1](url)
- [Link 2](url)

### C. Change Log
| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | <Date> | <Name> | Initial draft |
```

---

## Step 3: Review Checklist

Before submitting for review:

### Completeness
- [ ] All sections filled out
- [ ] User stories have acceptance criteria
- [ ] Success metrics are measurable
- [ ] Technical specs are detailed enough

### Compliance
- [ ] GDPR/NDPA requirements addressed
- [ ] Security requirements defined
- [ ] Accessibility requirements included
- [ ] Audit logging requirements specified

### Feasibility
- [ ] Tech Lead has reviewed technical specs
- [ ] Dependencies are identified
- [ ] Timeline is realistic
- [ ] Risks are documented

---

## Step 4: Create PRD Issue

// turbo
```bash
gh issue create \
  --title "[PRD] <Feature Name>" \
  --body "## Product Requirements Document

**Document**: [PRD Link](link-to-prd)
**Feature Request**: #<issue-number>

### Summary
<One paragraph summary>

### Review Requested From
- [ ] @<product-owner> - Business requirements
- [ ] @<tech-lead> - Technical feasibility
- [ ] @<design-lead> - UX/UI requirements
- [ ] @<security> - Security requirements

### Timeline
- PRD Review: <date>
- Design Start: <date>
- Development Start: <date>

### Checklist
- [ ] All sections complete
- [ ] Compliance requirements addressed
- [ ] Technical specs reviewed
- [ ] Risks documented" \
  --label "prd,documentation,needs-review"
```

---

## Step 5: Approval Process

1. **Product Owner**: Approves business requirements
2. **Tech Lead**: Approves technical feasibility
3. **Design Lead**: Approves UX requirements
4. **Security**: Approves security requirements

After all approvals:

// turbo
```bash
gh issue comment <issue-number> --body "✅ PRD Approved

All stakeholders have approved. Ready for implementation.

**Next Steps:**
1. Create implementation issues
2. Begin design work
3. Schedule sprint planning"
```

---

## Quick Reference

```bash
# Create PRD document
touch docs/prd/PRD-<feature-name>.md

# Create review issue
gh issue create --title "[PRD] <feature>" --label "prd,needs-review"

# After approval
gh issue edit <number> --add-label "approved"
gh issue close <number> --comment "PRD approved, implementation starting"
```

---

## Best Practices

1. **Be Specific**: Vague requirements lead to scope creep
2. **Prioritize Ruthlessly**: Use MoSCoW (Must/Should/Could/Won't)
3. **Include Edge Cases**: Think about error states
4. **Define Success**: Metrics should be measurable
5. **Consider Compliance**: GDPR/security from the start
6. **Keep Updated**: PRD is a living document
7. **Link Everything**: Connect to issues, designs, ADRs

---
description: Conduct a thorough code review following best practices, security standards, and compliance requirements
---

# Code Review Workflow

This workflow guides you through conducting a comprehensive code review that ensures code quality, security, compliance, and maintainability.

## Prerequisites

- Pull request URL or branch to review
- Access to the repository
- GitHub CLI (`gh`) installed and authenticated

---

## Step 1: Prepare for Review

### 1.1 Get PR Information

// turbo
```bash
gh pr view <pr-number> --json title,body,author,files,additions,deletions
```

### 1.2 Check Out the Branch

// turbo
```bash
gh pr checkout <pr-number>
```

### 1.3 Review PR Size

| Size | Lines Changed | Review Time |
|------|---------------|-------------|
| XS | < 50 | 15 min |
| S | 50-200 | 30 min |
| M | 200-500 | 1 hour |
| L | 500-1000 | 2 hours |
| XL | > 1000 | Split PR recommended |

---

## Step 2: Automated Checks

### 2.1 Run Linting

// turbo
```bash
npm run lint
```

### 2.2 Run Tests

// turbo
```bash
npm run test
```

### 2.3 Run Type Check

// turbo
```bash
npm run type-check
```

### 2.4 Run Build

// turbo
```bash
npm run build
```

**All checks must pass before manual review.**

---

## Step 3: Code Quality Review

### 3.1 Architecture & Design

- [ ] **Single Responsibility**: Each function/class does one thing
- [ ] **DRY**: No unnecessary duplication
- [ ] **SOLID Principles**: Followed where applicable
- [ ] **Separation of Concerns**: Logic properly layered
- [ ] **Consistent Patterns**: Follows existing codebase patterns

### 3.2 Code Clarity

- [ ] **Naming**: Variables, functions, classes have clear names
- [ ] **Comments**: Complex logic is explained (but code is self-documenting)
- [ ] **Function Length**: Functions are < 50 lines
- [ ] **File Length**: Files are < 500 lines
- [ ] **Complexity**: Cyclomatic complexity is reasonable

### 3.3 TypeScript Quality

- [ ] **No `any` Types**: Proper types used throughout
- [ ] **Interfaces Defined**: Data structures have interfaces
- [ ] **Null Safety**: Optional chaining and nullish coalescing used
- [ ] **Type Guards**: Used for runtime type checking
- [ ] **Generics**: Used appropriately for reusability

### 3.4 Error Handling

- [ ] **Try/Catch**: Async operations wrapped properly
- [ ] **Error Messages**: Clear and actionable
- [ ] **Error Logging**: Errors logged for debugging
- [ ] **User Feedback**: Errors shown to users appropriately
- [ ] **Graceful Degradation**: Failures handled gracefully

---

## Step 4: Security Review

### 4.1 Authentication & Authorization

- [ ] **Auth Required**: Protected routes require authentication
- [ ] **RBAC Enforced**: Permissions checked before actions
- [ ] **Session Handling**: Sessions managed securely
- [ ] **Token Validation**: JWTs validated properly

### 4.2 Input Validation

- [ ] **Schema Validation**: Zod schemas for all inputs
- [ ] **Sanitization**: User input sanitized
- [ ] **SQL Injection**: Parameterized queries used
- [ ] **XSS Prevention**: Output properly escaped
- [ ] **File Upload**: File types and sizes validated

### 4.3 Data Protection

- [ ] **Sensitive Data**: Not logged or exposed
- [ ] **Encryption**: Sensitive data encrypted
- [ ] **Environment Variables**: Secrets not hardcoded
- [ ] **HTTPS**: External calls use HTTPS

### 4.4 Security Checklist

```markdown
## Security Review Checklist
- [ ] No hardcoded secrets or API keys
- [ ] Authentication required for protected routes
- [ ] Authorization (RBAC) checked before actions
- [ ] Input validation with Zod schemas
- [ ] SQL injection prevention (parameterized queries)
- [ ] XSS prevention (output escaping)
- [ ] CSRF protection (if applicable)
- [ ] Rate limiting considered
- [ ] Sensitive data not logged
- [ ] Error messages don't leak sensitive info
```

---

## Step 5: Compliance Review

### 5.1 GDPR/NDPA Compliance

- [ ] **Consent**: User consent obtained for data collection
- [ ] **Data Minimization**: Only necessary data collected
- [ ] **Right to Access**: Users can access their data
- [ ] **Right to Delete**: Users can delete their data
- [ ] **Audit Logging**: Data access is logged
- [ ] **Retention**: Data retention policy followed

### 5.2 Accessibility (WCAG 2.1)

- [ ] **Keyboard Navigation**: All interactive elements accessible
- [ ] **Screen Reader**: ARIA labels present
- [ ] **Color Contrast**: 4.5:1 ratio maintained
- [ ] **Focus Indicators**: Visible focus states
- [ ] **Alt Text**: Images have alt text
- [ ] **Form Labels**: All inputs have labels

### 5.3 Audit Logging

- [ ] **Actions Logged**: CRUD operations logged
- [ ] **User ID**: Actor identified in logs
- [ ] **Timestamp**: Actions timestamped
- [ ] **Resource ID**: Affected resources identified
- [ ] **IP Address**: Client IP logged (where appropriate)

---

## Step 6: Performance Review

### 6.1 Frontend Performance

- [ ] **Bundle Size**: No unnecessary imports
- [ ] **Lazy Loading**: Components lazy loaded where appropriate
- [ ] **Memoization**: useMemo/useCallback used appropriately
- [ ] **Re-renders**: Unnecessary re-renders avoided
- [ ] **Images**: Optimized and properly sized

### 6.2 Backend Performance

- [ ] **Database Queries**: Efficient queries, proper indexes
- [ ] **N+1 Queries**: Avoided with proper joins
- [ ] **Caching**: Appropriate caching implemented
- [ ] **Pagination**: Large datasets paginated
- [ ] **Async Operations**: Long operations are async

### 6.3 API Performance

- [ ] **Response Size**: Minimal data returned
- [ ] **Compression**: Responses compressed
- [ ] **Batching**: Multiple requests batched where possible

---

## Step 7: Testing Review

### 7.1 Test Coverage

| File Type | Required Coverage |
|-----------|-------------------|
| Services | 100% |
| API Routes | 100% |
| Utilities | 100% |
| Schemas | 100% |
| Hooks | 95% |
| Components | 80-90% |

### 7.2 Test Quality

- [ ] **Descriptive Names**: Test names describe behavior
- [ ] **AAA Pattern**: Arrange, Act, Assert structure
- [ ] **Edge Cases**: Edge cases covered
- [ ] **Error Cases**: Error paths tested
- [ ] **Mocks**: External dependencies mocked
- [ ] **No Flaky Tests**: Tests are deterministic

---

## Step 8: Documentation Review

- [ ] **README Updated**: If setup changes
- [ ] **API Docs**: New endpoints documented
- [ ] **Code Comments**: Complex logic explained
- [ ] **Type Definitions**: Interfaces documented
- [ ] **Migration Notes**: Breaking changes documented

---

## Step 9: Provide Feedback

### 9.1 Comment Types

Use these prefixes for clarity:

| Prefix | Meaning | Action Required |
|--------|---------|-----------------|
| `[BLOCKER]` | Must fix before merge | Yes |
| `[SUGGESTION]` | Recommended improvement | Optional |
| `[QUESTION]` | Need clarification | Response needed |
| `[NITPICK]` | Minor style issue | Optional |
| `[PRAISE]` | Good work! | None |

### 9.2 Comment Template

```markdown
**[TYPE]** Brief description

<Detailed explanation>

**Suggestion:**
```code
// Suggested fix
```

**Reference:** [Link to docs/pattern]
```

### 9.3 Submit Review

// turbo
```bash
gh pr review <pr-number> --comment --body "## Code Review Summary

### ✅ Passed
- Linting
- Tests
- Type checking
- Build

### 📝 Feedback
- [BLOCKER] <issue 1>
- [SUGGESTION] <issue 2>
- [PRAISE] <positive feedback>

### 🔒 Security
- [ ] Auth/authz verified
- [ ] Input validation present
- [ ] No sensitive data exposed

### ♿ Accessibility
- [ ] Keyboard navigation works
- [ ] Screen reader compatible

### 📊 Overall
<Summary and recommendation>"
```

---

## Step 10: Approve or Request Changes

### Approve

// turbo
```bash
gh pr review <pr-number> --approve --body "✅ LGTM! 

All checks pass, code quality is good, security and compliance requirements met.

Ship it! 🚀"
```

### Request Changes

// turbo
```bash
gh pr review <pr-number> --request-changes --body "🔄 Changes Requested

Please address the following before merge:

1. [BLOCKER] <issue 1>
2. [BLOCKER] <issue 2>

Happy to re-review once addressed."
```

---

## Quick Reference

```bash
# View PR details
gh pr view <number>

# Checkout PR branch
gh pr checkout <number>

# View changed files
gh pr diff <number>

# Add comment
gh pr comment <number> --body "<comment>"

# Approve
gh pr review <number> --approve

# Request changes
gh pr review <number> --request-changes --body "<feedback>"

# Merge (after approval)
gh pr merge <number> --squash --delete-branch
```

---

## Code Review Checklist Summary

```markdown
## Quick Review Checklist

### Code Quality
- [ ] Follows project patterns
- [ ] No code duplication
- [ ] Clear naming
- [ ] Proper error handling
- [ ] No `any` types

### Security
- [ ] Auth/authz implemented
- [ ] Input validated
- [ ] No hardcoded secrets
- [ ] Sensitive data protected

### Compliance
- [ ] GDPR/NDPA requirements met
- [ ] Audit logging present
- [ ] Accessibility standards met

### Testing
- [ ] Tests added/updated
- [ ] Coverage targets met
- [ ] Edge cases covered

### Performance
- [ ] No N+1 queries
- [ ] Proper pagination
- [ ] No memory leaks

### Documentation
- [ ] README updated if needed
- [ ] API docs updated
- [ ] Complex logic commented
```

---

## Best Practices

1. **Be Constructive**: Focus on the code, not the person
2. **Be Specific**: Point to exact lines and suggest fixes
3. **Be Timely**: Review within SLA (24h for features, 8h for bugs)
4. **Be Thorough**: Don't rubber-stamp reviews
5. **Be Consistent**: Apply same standards to all code
6. **Learn Together**: Reviews are learning opportunities
7. **Automate**: Let CI catch what it can

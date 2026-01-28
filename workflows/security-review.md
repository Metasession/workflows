---
description: Conduct a comprehensive security review for code changes, features, or systems
---

# Security Review Workflow

This workflow guides you through conducting a comprehensive security review following OWASP guidelines, compliance requirements (GDPR/NDPA), and industry best practices.

## Prerequisites

- Code or feature to review
- Access to the codebase
- Understanding of security requirements
- OWASP Top 10 knowledge

---

## Step 1: Define Review Scope

### 1.1 Identify Review Type

| Type | Trigger | Depth |
|------|---------|-------|
| **PR Review** | Every PR with security impact | Standard |
| **Feature Review** | New feature with auth/data | Deep |
| **Periodic Audit** | Quarterly | Comprehensive |
| **Incident Response** | Security incident | Focused |

### 1.2 Scope Checklist

- [ ] Authentication changes
- [ ] Authorization/RBAC changes
- [ ] Data handling (PII, sensitive data)
- [ ] External API integrations
- [ ] File uploads
- [ ] User input handling
- [ ] Database queries
- [ ] Third-party dependencies

---

## Step 2: OWASP Top 10 Review

### 2.1 A01: Broken Access Control

```typescript
// ✅ Good: Check authorization
const hasPermission = await PermissionService.hasPermission(user.id, 'resource.action');
if (!hasPermission) {
  return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
}

// ❌ Bad: No authorization check
const data = await supabase.from('sensitive_data').select('*');
```

**Checklist:**
- [ ] All endpoints require authentication
- [ ] Authorization checked before actions
- [ ] RBAC properly implemented
- [ ] No direct object references without validation
- [ ] CORS properly configured

### 2.2 A02: Cryptographic Failures

```typescript
// ✅ Good: Use environment variables for secrets
const apiKey = process.env.API_SECRET_KEY;

// ❌ Bad: Hardcoded secrets
const apiKey = 'sk_live_abc123';
```

**Checklist:**
- [ ] No hardcoded secrets
- [ ] Sensitive data encrypted at rest
- [ ] HTTPS enforced
- [ ] Strong password hashing (bcrypt, argon2)
- [ ] Secure session management

### 2.3 A03: Injection

```typescript
// ✅ Good: Parameterized queries
const { data } = await supabase
  .from('users')
  .select('*')
  .eq('email', userInput);

// ❌ Bad: String concatenation
const query = `SELECT * FROM users WHERE email = '${userInput}'`;
```

**Checklist:**
- [ ] Parameterized queries used
- [ ] Input validation with Zod schemas
- [ ] No eval() or dynamic code execution
- [ ] Template literals properly escaped
- [ ] Command injection prevented

### 2.4 A04: Insecure Design

**Checklist:**
- [ ] Threat modeling completed
- [ ] Security requirements documented
- [ ] Secure defaults implemented
- [ ] Fail-safe mechanisms in place
- [ ] Rate limiting implemented

### 2.5 A05: Security Misconfiguration

```typescript
// ✅ Good: Proper error handling
return NextResponse.json(
  { error: 'An error occurred' },
  { status: 500 }
);

// ❌ Bad: Exposing stack traces
return NextResponse.json(
  { error: error.message, stack: error.stack },
  { status: 500 }
);
```

**Checklist:**
- [ ] Debug mode disabled in production
- [ ] Error messages don't leak info
- [ ] Security headers configured
- [ ] Unnecessary features disabled
- [ ] Default credentials changed

### 2.6 A06: Vulnerable Components

// turbo
```bash
npm audit
```

**Checklist:**
- [ ] Dependencies up to date
- [ ] No known vulnerabilities
- [ ] Unused dependencies removed
- [ ] License compliance verified

### 2.7 A07: Authentication Failures

```typescript
// ✅ Good: Verify authentication
const { data: { user }, error } = await supabase.auth.getUser();
if (!user) {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

// ❌ Bad: Trust client-side auth
const userId = request.headers.get('x-user-id');
```

**Checklist:**
- [ ] Strong password requirements
- [ ] Multi-factor authentication available
- [ ] Session timeout implemented
- [ ] Brute force protection
- [ ] Secure password reset flow

### 2.8 A08: Data Integrity Failures

**Checklist:**
- [ ] Input validation on all data
- [ ] Integrity checks on critical data
- [ ] Signed tokens for sensitive operations
- [ ] Audit logging for changes

### 2.9 A09: Logging & Monitoring

```typescript
// ✅ Good: Audit logging
await AuditLogService.log({
  userId: user.id,
  action: 'DELETE',
  resourceType: 'user',
  resourceId: targetUserId,
  ipAddress: request.headers.get('x-forwarded-for')
});
```

**Checklist:**
- [ ] Security events logged
- [ ] Audit trail maintained
- [ ] Log injection prevented
- [ ] Sensitive data not logged
- [ ] Monitoring alerts configured

### 2.10 A10: Server-Side Request Forgery (SSRF)

```typescript
// ✅ Good: Validate URLs
const allowedDomains = ['api.trusted.com'];
const url = new URL(userProvidedUrl);
if (!allowedDomains.includes(url.hostname)) {
  throw new Error('Invalid URL');
}

// ❌ Bad: Fetch any URL
const response = await fetch(userProvidedUrl);
```

**Checklist:**
- [ ] URL validation for external requests
- [ ] Allowlist for external domains
- [ ] No internal network access from user input

---

## Step 3: Compliance Review

### 3.1 GDPR/NDPA Compliance

**Data Collection:**
- [ ] Consent obtained before collection
- [ ] Purpose clearly stated
- [ ] Data minimization applied
- [ ] Retention period defined

**Data Subject Rights:**
- [ ] Right to access implemented
- [ ] Right to delete implemented
- [ ] Right to export implemented
- [ ] Right to rectify implemented

**Security:**
- [ ] Data encrypted at rest
- [ ] Data encrypted in transit
- [ ] Access controls in place
- [ ] Breach notification process defined

### 3.2 Audit Logging

```typescript
// Required audit events
const AUDIT_EVENTS = [
  'LOGIN',
  'LOGOUT',
  'CREATE',
  'UPDATE',
  'DELETE',
  'EXPORT',
  'PERMISSION_CHANGE',
  'SETTINGS_CHANGE'
];
```

**Checklist:**
- [ ] All CRUD operations logged
- [ ] User actions tracked
- [ ] IP addresses recorded
- [ ] Timestamps accurate
- [ ] Logs tamper-proof

---

## Step 4: Code Analysis

### 4.1 Static Analysis

// turbo
```bash
# Run security linting
npm run lint

# Check for secrets
npx secretlint "**/*"
```

### 4.2 Dependency Audit

// turbo
```bash
npm audit --audit-level=high
```

### 4.3 Search for Common Issues

// turbo
```bash
# Find potential SQL injection
git grep -n "SELECT.*\${" --include="*.ts"

# Find hardcoded secrets
git grep -n "password\s*=" --include="*.ts" --include="*.tsx"

# Find console.log with sensitive data
git grep -n "console.log.*password\|console.log.*token" --include="*.ts"
```

---

## Step 5: Document Findings

### 5.1 Finding Template

```markdown
## Security Finding: <Title>

**Severity**: Critical / High / Medium / Low
**Category**: <OWASP category>
**Location**: `<file:line>`

### Description
<What is the issue?>

### Impact
<What could happen if exploited?>

### Reproduction Steps
1. <Step 1>
2. <Step 2>

### Recommendation
<How to fix?>

### Code Example
```typescript
// Before (vulnerable)
<vulnerable code>

// After (fixed)
<fixed code>
```
```

### 5.2 Severity Classification

| Severity | Criteria | SLA |
|----------|----------|-----|
| **Critical** | RCE, data breach, auth bypass | Immediate |
| **High** | Privilege escalation, data leak | 24 hours |
| **Medium** | Limited impact, requires auth | 1 week |
| **Low** | Minimal impact, edge case | 1 month |

---

## Step 6: Create Security Issue

// turbo
```bash
gh issue create \
  --title "[Security] <finding-title>" \
  --body "## Security Finding

**Severity**: <level>
**Category**: <OWASP category>
**Found By**: @<username>
**Date**: $(date)

### Description
<description>

### Impact
<impact>

### Location
\`<file:line>\`

### Recommendation
<fix>

### Checklist
- [ ] Fix implemented
- [ ] Tests added
- [ ] Security review of fix
- [ ] Deployed to production" \
  --label "security,<severity>"
```

---

## Step 7: Security Review Report

```markdown
# Security Review Report

**Project**: <project-name>
**Review Date**: <date>
**Reviewer**: <name>
**Scope**: <description>

## Executive Summary
<Brief overview of findings>

## Findings Summary

| Severity | Count |
|----------|-------|
| Critical | <n> |
| High | <n> |
| Medium | <n> |
| Low | <n> |

## Detailed Findings

### Finding 1: <Title>
<details>

### Finding 2: <Title>
<details>

## Recommendations

### Immediate Actions
1. <action>
2. <action>

### Short-term Improvements
1. <improvement>
2. <improvement>

### Long-term Enhancements
1. <enhancement>
2. <enhancement>

## Compliance Status

| Requirement | Status |
|-------------|--------|
| GDPR | ✅ / ⚠️ / ❌ |
| NDPA | ✅ / ⚠️ / ❌ |
| OWASP Top 10 | ✅ / ⚠️ / ❌ |

## Conclusion
<summary and next steps>
```

---

## Quick Reference

```bash
# Dependency audit
npm audit

# Search for secrets
git grep -n "api_key\|secret\|password" --include="*.ts"

# Check for SQL injection patterns
git grep -n "\${.*}" --include="*.ts" | grep -i "select\|insert\|update\|delete"

# Find console.log statements
git grep -n "console.log" --include="*.ts" --include="*.tsx"

# Check for eval usage
git grep -n "eval(" --include="*.ts"
```

---

## Security Review Checklist

```markdown
## Authentication & Authorization
- [ ] All endpoints require auth
- [ ] RBAC properly implemented
- [ ] Session management secure
- [ ] Password policy enforced

## Input Validation
- [ ] All inputs validated
- [ ] Zod schemas used
- [ ] SQL injection prevented
- [ ] XSS prevented

## Data Protection
- [ ] Encryption at rest
- [ ] Encryption in transit
- [ ] No hardcoded secrets
- [ ] Sensitive data not logged

## Compliance
- [ ] GDPR requirements met
- [ ] NDPA requirements met
- [ ] Audit logging implemented
- [ ] Data retention defined

## Dependencies
- [ ] No known vulnerabilities
- [ ] Dependencies up to date
- [ ] Unused deps removed

## Monitoring
- [ ] Security events logged
- [ ] Alerts configured
- [ ] Incident response ready
```

---

## Best Practices

1. **Shift Left**: Security review early in development
2. **Automate**: Use SAST/DAST tools in CI/CD
3. **Defense in Depth**: Multiple layers of security
4. **Least Privilege**: Minimal permissions by default
5. **Fail Secure**: Deny by default on errors
6. **Keep Updated**: Regular dependency updates
7. **Document**: Maintain security documentation
8. **Train**: Regular security training for team

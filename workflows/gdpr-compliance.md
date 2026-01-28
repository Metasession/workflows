---
description: Ensure GDPR and NDPA compliance for features handling personal data
---

# GDPR/NDPA Compliance Workflow

This workflow guides you through ensuring GDPR (EU) and NDPA (Nigeria) compliance for features that collect, process, or store personal data.

## Prerequisites

- Feature or code that handles personal data
- Understanding of data flows
- Access to compliance documentation

---

## Step 1: Data Mapping

### 1.1 Identify Personal Data

| Data Type | Examples | Sensitivity |
|-----------|----------|-------------|
| **Identifiers** | Name, email, phone, ID | Medium |
| **Contact** | Address, location | Medium |
| **Professional** | Resume, work history, skills | Medium |
| **Financial** | Salary, bank details | High |
| **Sensitive** | Health, religion, ethnicity | Very High |
| **Behavioral** | Usage patterns, preferences | Low-Medium |

### 1.2 Data Flow Mapping

```markdown
## Data Flow: <Feature Name>

### Collection Point
- **Source**: <where data comes from>
- **Method**: <form, API, import>
- **Consent**: <how consent is obtained>

### Processing
- **Purpose**: <why data is processed>
- **Operations**: <what happens to data>
- **Third Parties**: <who else processes>

### Storage
- **Location**: <where stored>
- **Duration**: <how long kept>
- **Encryption**: <yes/no>

### Access
- **Who**: <roles with access>
- **Why**: <purpose of access>
- **Logging**: <is access logged>
```

---

## Step 2: Consent Requirements

### 2.1 Consent Checklist

- [ ] **Freely Given**: No coercion or bundling
- [ ] **Specific**: Clear purpose stated
- [ ] **Informed**: User understands what they consent to
- [ ] **Unambiguous**: Clear affirmative action
- [ ] **Withdrawable**: Easy to revoke consent

### 2.2 Consent Implementation

```typescript
// Consent collection in forms
<FormField
  control={form.control}
  name="dataProcessingConsent"
  render={({ field }) => (
    <FormItem className="flex items-start space-x-3">
      <FormControl>
        <Checkbox
          checked={field.value}
          onCheckedChange={field.onChange}
          required
        />
      </FormControl>
      <div className="space-y-1 leading-none">
        <FormLabel>
          I consent to the processing of my personal data *
        </FormLabel>
        <FormDescription>
          Your data will be used to process your application. 
          See our <Link href="/privacy">Privacy Policy</Link>.
        </FormDescription>
      </div>
    </FormItem>
  )}
/>
```

### 2.3 Record Consent

```typescript
// Record consent in database
await ConsentService.recordConsent({
  userId: user.id,
  consentType: 'data_processing',
  granted: true,
  ipAddress: request.headers.get('x-forwarded-for'),
  userAgent: request.headers.get('user-agent'),
  version: '1.0',
  source: 'application_form'
});
```

---

## Step 3: Data Subject Rights

### 3.1 Right to Access (Article 15)

```typescript
// API: GET /api/compliance/my-data
export async function GET(request: NextRequest) {
  const user = await getAuthenticatedUser(request);
  
  // Gather all user data
  const userData = await ComplianceService.exportUserData(user.id);
  
  return NextResponse.json({
    success: true,
    data: userData,
    exportedAt: new Date().toISOString()
  });
}
```

**Checklist:**
- [ ] User can request their data
- [ ] Data provided within 30 days
- [ ] Data in portable format (JSON/CSV)
- [ ] Free of charge

### 3.2 Right to Rectification (Article 16)

```typescript
// API: PUT /api/profile
// Allow users to update their personal data
```

**Checklist:**
- [ ] User can update their data
- [ ] Changes reflected immediately
- [ ] Audit log of changes

### 3.3 Right to Erasure (Article 17)

```typescript
// API: DELETE /api/compliance/my-data
export async function DELETE(request: NextRequest) {
  const user = await getAuthenticatedUser(request);
  
  // Delete or anonymize all user data
  await ComplianceService.deleteUserData(user.id);
  
  // Log the deletion
  await AuditLogService.log({
    userId: user.id,
    action: 'DATA_DELETION',
    resourceType: 'user_data',
    details: { reason: 'user_request' }
  });
  
  return NextResponse.json({ success: true });
}
```

**Checklist:**
- [ ] User can request deletion
- [ ] Data deleted within 30 days
- [ ] Backups eventually purged
- [ ] Third parties notified

### 3.4 Right to Data Portability (Article 20)

```typescript
// Export data in machine-readable format
const exportData = {
  profile: userProfile,
  applications: userApplications,
  documents: userDocuments,
  exportedAt: new Date().toISOString(),
  format: 'JSON'
};
```

**Checklist:**
- [ ] Data exportable in JSON/CSV
- [ ] Includes all personal data
- [ ] Machine-readable format

### 3.5 Right to Object (Article 21)

**Checklist:**
- [ ] User can opt out of marketing
- [ ] User can object to profiling
- [ ] Objections processed promptly

---

## Step 4: Data Protection Measures

### 4.1 Encryption

```typescript
// Data at rest - Supabase handles this
// Data in transit - HTTPS enforced

// Additional encryption for sensitive fields
import { encrypt, decrypt } from '@/lib/utils/encryption';

const encryptedSSN = encrypt(ssn, process.env.ENCRYPTION_KEY);
```

### 4.2 Access Control

```typescript
// RLS policies for data access
CREATE POLICY "users_own_data" ON user_data
  FOR ALL
  USING (user_id = auth.uid());

// Application-level RBAC
const hasAccess = await PermissionService.hasPermission(
  user.id,
  'candidates.view'
);
```

### 4.3 Data Minimization

```typescript
// Only collect necessary data
const applicationSchema = z.object({
  firstName: z.string(),      // Required
  lastName: z.string(),       // Required
  email: z.string().email(),  // Required
  phone: z.string().optional(), // Optional - only if needed
  // Don't collect: DOB, SSN, etc. unless required
});
```

### 4.4 Retention Policies

```typescript
// Define retention periods
const RETENTION_PERIODS = {
  applications: 2 * 365 * 24 * 60 * 60 * 1000, // 2 years
  audit_logs: 7 * 365 * 24 * 60 * 60 * 1000,   // 7 years
  session_data: 30 * 24 * 60 * 60 * 1000,      // 30 days
  marketing_consent: 3 * 365 * 24 * 60 * 60 * 1000, // 3 years
};

// Automated cleanup job
async function cleanupExpiredData() {
  const cutoffDate = new Date(Date.now() - RETENTION_PERIODS.applications);
  await supabase
    .from('applications')
    .delete()
    .lt('created_at', cutoffDate.toISOString());
}
```

---

## Step 5: Audit Logging

### 5.1 Required Audit Events

```typescript
const AUDIT_EVENTS = {
  // Data access
  VIEW_PERSONAL_DATA: 'view_personal_data',
  EXPORT_DATA: 'export_data',
  
  // Data modification
  CREATE_RECORD: 'create_record',
  UPDATE_RECORD: 'update_record',
  DELETE_RECORD: 'delete_record',
  
  // Consent
  CONSENT_GRANTED: 'consent_granted',
  CONSENT_WITHDRAWN: 'consent_withdrawn',
  
  // Security
  LOGIN: 'login',
  LOGOUT: 'logout',
  PASSWORD_CHANGE: 'password_change',
  PERMISSION_CHANGE: 'permission_change'
};
```

### 5.2 Audit Log Implementation

```typescript
await AuditLogService.log({
  userId: user.id,
  action: 'VIEW_PERSONAL_DATA',
  resourceType: 'candidate',
  resourceId: candidateId,
  details: {
    fields: ['email', 'phone', 'resume'],
    purpose: 'application_review'
  },
  ipAddress: request.headers.get('x-forwarded-for'),
  userAgent: request.headers.get('user-agent'),
  timestamp: new Date().toISOString()
});
```

---

## Step 6: Privacy Policy Updates

### 6.1 Required Sections

```markdown
# Privacy Policy

## 1. Data Controller
<Company name and contact>

## 2. Data We Collect
<List all personal data collected>

## 3. How We Use Your Data
<Purposes of processing>

## 4. Legal Basis
<GDPR Article 6 basis>

## 5. Data Sharing
<Third parties and transfers>

## 6. Data Retention
<How long data is kept>

## 7. Your Rights
- Right to access
- Right to rectification
- Right to erasure
- Right to data portability
- Right to object
- Right to withdraw consent

## 8. Security Measures
<How data is protected>

## 9. Contact
<DPO contact information>

## 10. Updates
<How policy changes are communicated>
```

### 6.2 Cookie Policy

```markdown
# Cookie Policy

## Essential Cookies
<Required for site function>

## Analytics Cookies
<Usage tracking - requires consent>

## Marketing Cookies
<Advertising - requires consent>

## Managing Cookies
<How to control cookies>
```

---

## Step 7: Breach Notification

### 7.1 Breach Response Plan

```markdown
## Data Breach Response

### Detection (0-1 hour)
1. Identify breach scope
2. Contain the breach
3. Notify security team

### Assessment (1-24 hours)
1. Determine data affected
2. Assess risk to individuals
3. Document findings

### Notification (24-72 hours)
1. Notify supervisory authority (if required)
2. Notify affected individuals (if high risk)
3. Document notifications

### Remediation (Ongoing)
1. Fix vulnerability
2. Implement preventive measures
3. Update security procedures
```

### 7.2 Breach Notification Template

```markdown
## Data Breach Notification

**Date of Breach**: <date>
**Date Discovered**: <date>
**Type of Breach**: <unauthorized access/loss/disclosure>

### Data Affected
- <data type 1>
- <data type 2>

### Individuals Affected
<number of individuals>

### Potential Impact
<description of potential harm>

### Actions Taken
1. <action 1>
2. <action 2>

### Recommendations
<steps individuals should take>

### Contact
<DPO contact for questions>
```

---

## Step 8: Compliance Checklist

### 8.1 GDPR Checklist

```markdown
## GDPR Compliance Checklist

### Lawful Basis
- [ ] Legal basis identified for each processing activity
- [ ] Consent obtained where required
- [ ] Legitimate interest assessment completed

### Transparency
- [ ] Privacy policy up to date
- [ ] Cookie consent implemented
- [ ] Data collection notices displayed

### Data Subject Rights
- [ ] Access request process
- [ ] Rectification process
- [ ] Erasure process
- [ ] Portability process
- [ ] Objection process

### Security
- [ ] Encryption at rest
- [ ] Encryption in transit
- [ ] Access controls
- [ ] Audit logging
- [ ] Breach response plan

### Accountability
- [ ] Data processing records
- [ ] DPO appointed (if required)
- [ ] Staff training
- [ ] Regular audits
```

### 8.2 NDPA Checklist

```markdown
## NDPA Compliance Checklist

### Consent
- [ ] Consent freely given
- [ ] Consent specific and informed
- [ ] Consent documented
- [ ] Withdrawal mechanism

### Data Subject Rights
- [ ] Right to access
- [ ] Right to rectification
- [ ] Right to deletion
- [ ] Right to data portability

### Security
- [ ] Appropriate security measures
- [ ] Access controls
- [ ] Encryption
- [ ] Regular security audits

### Accountability
- [ ] Data protection policy
- [ ] Staff training
- [ ] Breach notification process
- [ ] Records of processing
```

---

## Quick Reference

```bash
# Check for PII in code
git grep -n "email\|phone\|address\|ssn" --include="*.ts"

# Find consent collection points
git grep -n "consent" --include="*.tsx"

# Check audit logging
git grep -n "AuditLogService" --include="*.ts"

# Find data deletion code
git grep -n "delete\|remove" --include="*.ts" | grep -i "user\|data"
```

---

## Compliance Review Template

```markdown
## GDPR/NDPA Compliance Review

**Feature**: <feature name>
**Reviewer**: <name>
**Date**: <date>

### Data Collected
| Data | Purpose | Consent | Retention |
|------|---------|---------|-----------|
| <data> | <purpose> | Yes/No | <period> |

### Compliance Status

| Requirement | Status | Notes |
|-------------|--------|-------|
| Consent | ✅/⚠️/❌ | <notes> |
| Access Rights | ✅/⚠️/❌ | <notes> |
| Deletion Rights | ✅/⚠️/❌ | <notes> |
| Data Minimization | ✅/⚠️/❌ | <notes> |
| Encryption | ✅/⚠️/❌ | <notes> |
| Audit Logging | ✅/⚠️/❌ | <notes> |

### Action Items
- [ ] <action 1>
- [ ] <action 2>

### Approval
- [ ] Compliance Officer: <name>
- [ ] Date: <date>
```

---

## Best Practices

1. **Privacy by Design**: Build privacy into features from the start
2. **Data Minimization**: Only collect what you need
3. **Purpose Limitation**: Use data only for stated purposes
4. **Transparency**: Be clear about data practices
5. **Security**: Protect data with appropriate measures
6. **Accountability**: Document everything
7. **Regular Audits**: Review compliance periodically
8. **Training**: Ensure team understands requirements

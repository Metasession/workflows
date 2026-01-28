---
description: Execute emergency rollback procedure when production issues are detected
---

# Rollback Workflow

This workflow guides you through executing an emergency rollback when critical issues are detected in production.

## Prerequisites

- Production issue identified
- Rollback decision made
- Access to deployment platform
- Database backup available (if applicable)

---

## Step 1: Assess the Situation

### 1.1 Severity Classification

| Severity | Criteria | Response Time | Rollback Decision |
|----------|----------|---------------|-------------------|
| **P0 - Critical** | System down, data loss, security breach | Immediate | Auto-rollback |
| **P1 - High** | Major feature broken, significant user impact | < 15 min | Likely rollback |
| **P2 - Medium** | Feature degraded, workaround exists | < 1 hour | Evaluate |
| **P3 - Low** | Minor issue, minimal impact | < 24 hours | Fix forward |

### 1.2 Quick Assessment

```markdown
## Incident Assessment

**Time Detected**: <timestamp>
**Severity**: P0 / P1 / P2 / P3
**Affected Users**: <percentage or count>
**Symptoms**: <brief description>
**Last Deployment**: <timestamp>
**Changes in Last Deploy**: <summary>
```

---

## Step 2: Notify Team

### 2.1 Immediate Notification

```
🚨 PRODUCTION INCIDENT - ROLLBACK INITIATED

Severity: P<level>
Issue: <brief description>
Impact: <user impact>
Action: Rolling back to v<previous-version>

ETA: <minutes>

Updates will follow.
```

### 2.2 Create Incident Issue

// turbo
```bash
gh issue create \
  --title "🚨 [INCIDENT] <brief-description>" \
  --body "## Production Incident

**Status**: 🔴 Active
**Severity**: P<level>
**Detected**: $(date)
**Rollback Initiated**: Yes

### Symptoms
<description>

### Impact
- Affected users: <count/percentage>
- Affected features: <list>

### Timeline
- $(date): Issue detected
- $(date): Rollback initiated

### Actions
- [ ] Rollback application
- [ ] Rollback database (if needed)
- [ ] Verify rollback
- [ ] Notify stakeholders
- [ ] Post-mortem scheduled" \
  --label "incident,production,P<level>"
```

---

## Step 3: Application Rollback

### 3.1 Vercel Rollback

// turbo
```bash
# List recent deployments
vercel ls --scope <team> | head -10
```

// turbo
```bash
# Rollback to previous deployment
vercel rollback <previous-deployment-url>
```

### 3.2 Git Revert (Alternative)

// turbo
```bash
git checkout main
git pull origin main

# Revert last commit
git revert HEAD --no-edit
git push origin main
```

### 3.3 Feature Flag Disable (If Applicable)

```bash
# Disable problematic feature flag
# Update environment variable or feature flag service
NEXT_PUBLIC_FEATURE_<name>=false
```

---

## Step 4: Database Rollback (If Needed)

### 4.1 Assess Database Impact

- [ ] Were migrations run in this deploy?
- [ ] Is data corrupted?
- [ ] Can we rollback without data loss?

### 4.2 Run Rollback Migration

```bash
# Run rollback script
psql $PRODUCTION_DATABASE_URL < migrations/<version>_ROLLBACK.sql
```

### 4.3 Restore from Backup (Last Resort)

```bash
# Restore from backup
# WARNING: This will lose data since backup

# Stop application first
vercel alias rm production.example.com

# Restore database
psql $PRODUCTION_DATABASE_URL < backup_<timestamp>.sql

# Redeploy previous version
vercel rollback <safe-deployment-url>
```

---

## Step 5: Verify Rollback

### 5.1 Health Check

// turbo
```bash
curl -s https://production.example.com/api/health | jq
```

### 5.2 Smoke Tests

// turbo
```bash
npx playwright test e2e/smoke/ --project=chromium
```

### 5.3 Verification Checklist

```markdown
## Rollback Verification

### Application
- [ ] Application is accessible
- [ ] Login works
- [ ] Core features work
- [ ] No console errors

### Data
- [ ] Data is intact
- [ ] No corruption
- [ ] Recent data preserved (if possible)

### Monitoring
- [ ] Error rate normalized
- [ ] Response times normal
- [ ] No new errors
```

---

## Step 6: Communicate Resolution

### 6.1 Update Incident Issue

// turbo
```bash
gh issue comment <incident-number> --body "## Rollback Complete ✅

**Rolled Back At**: $(date)
**Previous Version**: v<version>
**Current Version**: v<rollback-version>

### Verification
- [x] Health check passed
- [x] Smoke tests passed
- [x] Error rate normalized

### Status
🟢 Service restored

### Next Steps
1. Root cause analysis
2. Fix development
3. Post-mortem meeting scheduled"
```

### 6.2 Notify Stakeholders

```
✅ PRODUCTION RESTORED

The production incident has been resolved via rollback.

Previous Version: v<version>
Current Version: v<rollback-version>
Downtime: <duration>

Root cause analysis in progress.
Post-mortem scheduled for <date/time>.
```

---

## Step 7: Post-Incident Actions

### 7.1 Create Post-Mortem Issue

// turbo
```bash
gh issue create \
  --title "[Post-Mortem] <incident-title> - $(date +%Y-%m-%d)" \
  --body "## Post-Mortem: <Incident Title>

### Incident Summary
**Date**: $(date)
**Duration**: <duration>
**Severity**: P<level>
**Impact**: <description>

### Timeline
| Time | Event |
|------|-------|
| <time> | Issue detected |
| <time> | Rollback initiated |
| <time> | Rollback complete |
| <time> | Service restored |

### Root Cause
<To be determined>

### Contributing Factors
- <Factor 1>
- <Factor 2>

### What Went Well
- <Positive 1>
- <Positive 2>

### What Went Wrong
- <Issue 1>
- <Issue 2>

### Action Items
- [ ] <Action 1> - Owner: @<name> - Due: <date>
- [ ] <Action 2> - Owner: @<name> - Due: <date>

### Lessons Learned
- <Lesson 1>
- <Lesson 2>

### Prevention Measures
- <Measure 1>
- <Measure 2>" \
  --label "post-mortem,incident"
```

### 7.2 Schedule Post-Mortem Meeting

- Within 24-48 hours of incident
- Include all involved parties
- Blameless culture
- Focus on process improvement

---

## Quick Reference

```bash
# Vercel rollback
vercel ls                           # List deployments
vercel rollback <deployment-url>    # Rollback

# Git revert
git revert HEAD --no-edit
git push origin main

# Database rollback
psql $DATABASE_URL < migrations/<version>_ROLLBACK.sql

# Verify
curl -s https://production.example.com/api/health | jq
npx playwright test e2e/smoke/
```

---

## Rollback Decision Tree

```
Issue Detected
     │
     ▼
Is system down or data at risk?
     │
    YES ──────► Immediate Rollback (P0)
     │
    NO
     │
     ▼
Is major feature broken?
     │
    YES ──────► Rollback within 15 min (P1)
     │
    NO
     │
     ▼
Is there a workaround?
     │
    YES ──────► Fix Forward (P2/P3)
     │
    NO
     │
     ▼
Rollback
```

---

## Rollback Checklist

```markdown
## Pre-Rollback
- [ ] Severity assessed
- [ ] Team notified
- [ ] Incident issue created
- [ ] Rollback target identified

## During Rollback
- [ ] Application rolled back
- [ ] Database rolled back (if needed)
- [ ] Feature flags disabled (if applicable)

## Post-Rollback
- [ ] Health check passed
- [ ] Smoke tests passed
- [ ] Error rate normalized
- [ ] Stakeholders notified

## Follow-Up
- [ ] Incident issue updated
- [ ] Post-mortem scheduled
- [ ] Action items created
```

---

## Emergency Contacts

| Role | Contact | When to Escalate |
|------|---------|------------------|
| On-Call Engineer | <contact> | First responder |
| Tech Lead | <contact> | P0/P1 incidents |
| Engineering Manager | <contact> | Extended outage |
| CTO | <contact> | Major incidents |

---

## Best Practices

1. **Speed Over Perfection**: Rollback first, investigate later
2. **Communicate Early**: Keep stakeholders informed
3. **Document Everything**: Timeline is crucial for post-mortem
4. **Blameless Culture**: Focus on process, not people
5. **Test Rollback Regularly**: Practice makes perfect
6. **Automate When Possible**: Reduce human error
7. **Learn and Improve**: Every incident is a learning opportunity

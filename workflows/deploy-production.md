---
description: Deploy application to production with proper approval, monitoring, and rollback procedures
---

# Deploy to Production Workflow

This workflow guides you through deploying the application to production with proper approval gates, monitoring, and rollback procedures.

## Prerequisites

- Staging deployment verified and approved
- All QA tests passed
- Stakeholder sign-off obtained
- Production access credentials
- Rollback plan prepared

---

## Step 1: Pre-Production Checklist

### 1.1 Verify Staging Approval

- [ ] QA sign-off received
- [ ] Product Owner approval
- [ ] No critical bugs in staging
- [ ] Performance benchmarks met

### 1.2 Review Changes

// turbo
```bash
git log --oneline origin/main..develop | head -20
```

### 1.3 Check for Breaking Changes

- [ ] API breaking changes documented
- [ ] Database migrations reviewed
- [ ] Feature flags configured
- [ ] Rollback scripts tested

---

## Step 2: Create Release

### 2.1 Create Release Branch

// turbo
```bash
git checkout develop
git pull origin develop
git checkout -b release/v<version>
```

### 2.2 Update Version

```bash
# Update package.json version
npm version <major|minor|patch> --no-git-tag-version
```

### 2.3 Update Changelog

```markdown
# Changelog

## [v<version>] - <date>

### Added
- <New feature 1>
- <New feature 2>

### Changed
- <Change 1>
- <Change 2>

### Fixed
- <Bug fix 1>
- <Bug fix 2>

### Security
- <Security fix 1>

### Breaking Changes
- <Breaking change 1> (Migration guide: <link>)
```

### 2.4 Create Release PR

// turbo
```bash
git add .
git commit -m "chore(release): prepare v<version>"
git push -u origin release/v<version>
```

// turbo
```bash
gh pr create \
  --title "Release v<version>" \
  --body "## Release v<version>

### Summary
<Brief summary of this release>

### Changes
$(git log --oneline origin/main..HEAD | head -20)

### Pre-Production Checklist
- [ ] Staging verified
- [ ] QA approved
- [ ] Product Owner approved
- [ ] Migrations tested
- [ ] Rollback plan ready
- [ ] Monitoring configured

### Deployment Plan
1. Merge to main
2. Apply migrations
3. Deploy to production
4. Verify deployment
5. Monitor for 30 minutes

### Rollback Plan
<Link to rollback procedure>

### Reviewers
- @<tech-lead>
- @<product-owner>" \
  --base main \
  --label "release,production"
```

---

## Step 3: Approval Gate

### 3.1 Required Approvals

| Role | Approval | Notes |
|------|----------|-------|
| Tech Lead | Required | Technical review |
| Product Owner | Required | Business approval |
| QA Lead | Required | Testing sign-off |
| Security | If applicable | Security review |

### 3.2 Final Checks

// turbo
```bash
npm run test
npm run lint
npm run build
```

---

## Step 4: Database Migrations

### 4.1 Backup Production Database

```bash
# Create backup before migration
pg_dump $PRODUCTION_DATABASE_URL > backup_$(date +%Y%m%d_%H%M%S).sql
```

### 4.2 Apply Migrations

```bash
# Apply migrations to production
# Use transaction for safety
psql $PRODUCTION_DATABASE_URL < migrations/<version>.sql
```

### 4.3 Verify Migration

```sql
-- Verify migration applied
SELECT * FROM schema_migrations ORDER BY version DESC LIMIT 5;

-- Verify data integrity
SELECT COUNT(*) FROM <affected_table>;
```

---

## Step 5: Deploy to Production

### 5.1 Merge Release

// turbo
```bash
gh pr merge release/v<version> --squash --delete-branch
```

### 5.2 Tag Release

// turbo
```bash
git checkout main
git pull origin main
git tag -a v<version> -m "Release v<version>"
git push origin v<version>
```

### 5.3 Deploy

```bash
# Vercel auto-deploys on main push
# Or manual deploy:
vercel --prod
```

### 5.4 Create GitHub Release

// turbo
```bash
gh release create v<version> \
  --title "v<version>" \
  --notes "## What's New

### Features
- <Feature 1>
- <Feature 2>

### Bug Fixes
- <Fix 1>
- <Fix 2>

### Full Changelog
<link-to-changelog>"
```

---

## Step 6: Post-Deployment Verification

### 6.1 Health Check

// turbo
```bash
curl -s https://production.example.com/api/health | jq
```

### 6.2 Smoke Tests

// turbo
```bash
npx playwright test e2e/smoke/ --project=chromium
```

### 6.3 Verification Checklist

```markdown
## Production Verification

### Critical Paths
- [ ] Homepage loads
- [ ] Login works
- [ ] Core feature works
- [ ] Payments work (if applicable)

### Data Integrity
- [ ] Existing data accessible
- [ ] New features work with data
- [ ] No data corruption

### Performance
- [ ] Response times normal
- [ ] No error spikes
- [ ] CPU/Memory normal

### Monitoring
- [ ] Error tracking active
- [ ] Analytics receiving data
- [ ] Alerts configured
```

---

## Step 7: Monitoring Period

### 7.1 Active Monitoring (30 minutes)

Monitor these metrics:

| Metric | Normal Range | Alert Threshold |
|--------|--------------|-----------------|
| Error Rate | < 0.1% | > 1% |
| Response Time (p95) | < 500ms | > 2000ms |
| CPU Usage | < 50% | > 80% |
| Memory Usage | < 70% | > 90% |

### 7.2 Error Tracking

```bash
# Check error tracking dashboard
# Sentry, LogRocket, etc.
```

### 7.3 User Feedback

- Monitor support channels
- Check social media mentions
- Review app store reviews (if applicable)

---

## Step 8: Announce Release

### 8.1 Internal Announcement

// turbo
```bash
gh issue create \
  --title "[Production] v<version> Deployed Successfully" \
  --body "## Production Deployment Complete ✅

**Version**: v<version>
**Deployed At**: $(date)
**Deployed By**: @<username>

### What's New
- <Feature 1>
- <Feature 2>

### Metrics (30 min post-deploy)
- Error Rate: <rate>%
- Response Time: <time>ms
- Status: ✅ Healthy

### Known Issues
- None

### Support
Report issues to #support channel" \
  --label "deployment,production,announcement"
```

### 8.2 External Announcement (if applicable)

- Update changelog page
- Send release email
- Post on social media
- Update documentation

---

## Rollback Procedure

### Immediate Rollback (< 5 minutes)

// turbo
```bash
# Rollback to previous deployment
vercel rollback

# Or revert commit
git revert HEAD
git push origin main
```

### Database Rollback

```bash
# Restore from backup
psql $PRODUCTION_DATABASE_URL < backup_<timestamp>.sql

# Or run rollback migration
psql $PRODUCTION_DATABASE_URL < migrations/<version>_ROLLBACK.sql
```

### Post-Rollback

1. Notify team immediately
2. Create incident report
3. Investigate root cause
4. Plan fix and re-deploy

---

## Quick Reference

```bash
# Create release branch
git checkout -b release/v<version>

# Update version
npm version patch --no-git-tag-version

# Create release PR
gh pr create --base main --title "Release v<version>"

# After merge, tag release
git tag -a v<version> -m "Release v<version>"
git push origin v<version>

# Create GitHub release
gh release create v<version> --title "v<version>"

# Rollback if needed
vercel rollback
```

---

## Production Deployment Checklist

```markdown
## Pre-Deployment
- [ ] Staging approved
- [ ] QA sign-off
- [ ] Product Owner approval
- [ ] Migrations tested
- [ ] Rollback plan ready
- [ ] Database backed up

## Deployment
- [ ] Release PR approved
- [ ] Merged to main
- [ ] Tag created
- [ ] Deployment successful

## Post-Deployment
- [ ] Health check passed
- [ ] Smoke tests passed
- [ ] Monitoring active
- [ ] 30-min observation complete

## Communication
- [ ] Team notified
- [ ] Release notes published
- [ ] Changelog updated
```

---

## Emergency Contacts

| Role | Contact | Escalation |
|------|---------|------------|
| On-Call Engineer | <contact> | Immediate |
| Tech Lead | <contact> | 15 min |
| Engineering Manager | <contact> | 30 min |
| CTO | <contact> | 1 hour |

---

## Best Practices

1. **Never Deploy on Friday**: Unless critical
2. **Deploy During Low Traffic**: Early morning or late evening
3. **Have Rollback Ready**: Always have a plan B
4. **Monitor Actively**: Stay online for 30 minutes post-deploy
5. **Communicate Early**: Notify team before and after
6. **Document Everything**: Keep deployment logs
7. **Test in Staging First**: Never skip staging

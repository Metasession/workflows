---
description: Deploy application to staging environment for testing and validation
---

# Deploy to Staging Workflow

This workflow guides you through deploying the application to a staging environment for testing and validation before production release.

## Prerequisites

- Code merged to `develop` branch
- All tests passing
- Access to staging environment
- Deployment credentials configured

---

## Step 1: Pre-Deployment Checks

### 1.1 Verify Branch Status

// turbo
```bash
git checkout develop
git pull origin develop
git log --oneline -5
```

### 1.2 Run All Tests

// turbo
```bash
npm run test
```

// turbo
```bash
npm run lint
```

// turbo
```bash
npm run type-check
```

// turbo
```bash
npm run build
```

**All checks must pass before deployment.**

### 1.3 Check for Breaking Changes

// turbo
```bash
git log --oneline develop...origin/main | head -20
```

Review changes since last production deploy.

---

## Step 2: Database Migrations

### 2.1 Review Pending Migrations

// turbo
```bash
ls -la migrations/*.sql | tail -10
```

### 2.2 Apply Migrations to Staging

```bash
# Connect to staging database
# Run pending migrations in order
```

### 2.3 Verify Migration Success

```sql
-- Check migration status
SELECT * FROM schema_migrations ORDER BY version DESC LIMIT 5;
```

---

## Step 3: Environment Configuration

### 3.1 Verify Environment Variables

Ensure staging environment has:

```bash
# Required variables
NEXT_PUBLIC_SUPABASE_URL=<staging-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<staging-key>
SUPABASE_SERVICE_ROLE_KEY=<staging-service-key>

# Feature flags
NEXT_PUBLIC_FEATURE_FLAG_NEW_FEATURE=true

# Staging-specific
NODE_ENV=production
NEXT_PUBLIC_ENV=staging
```

### 3.2 Verify Third-Party Services

- [ ] Supabase staging project configured
- [ ] Email service (staging mode)
- [ ] Analytics (staging property)
- [ ] Error tracking (staging environment)

---

## Step 4: Deploy to Staging

### 4.1 Vercel Deployment

// turbo
```bash
vercel --env staging
```

Or via Git:

// turbo
```bash
git push origin develop
```

### 4.2 Manual Deployment (if applicable)

```bash
# Build
npm run build

# Deploy
npm run deploy:staging
```

### 4.3 Monitor Deployment

```bash
# Check deployment status
vercel ls --scope <team>

# View deployment logs
vercel logs <deployment-url>
```

---

## Step 5: Post-Deployment Verification

### 5.1 Smoke Tests

Run critical path tests:

// turbo
```bash
npx playwright test e2e/smoke/ --project=chromium
```

### 5.2 Manual Verification Checklist

```markdown
## Staging Verification Checklist

### Authentication
- [ ] Login works
- [ ] Logout works
- [ ] Password reset works
- [ ] Session persists

### Core Features
- [ ] Dashboard loads
- [ ] Job listing works
- [ ] Application submission works
- [ ] Admin panel accessible

### Data Integrity
- [ ] Existing data displays correctly
- [ ] New data can be created
- [ ] Updates work
- [ ] Deletes work

### Performance
- [ ] Page load < 3s
- [ ] No console errors
- [ ] No network errors

### Mobile
- [ ] Responsive design works
- [ ] Touch interactions work
```

### 5.3 API Health Check

// turbo
```bash
curl -s https://staging.example.com/api/health | jq
```

---

## Step 6: Notify Stakeholders

### 6.1 Create Deployment Notification

// turbo
```bash
gh issue create \
  --title "[Staging Deploy] $(date +%Y-%m-%d) - v<version>" \
  --body "## Staging Deployment Complete

**Environment**: Staging
**URL**: https://staging.example.com
**Deployed At**: $(date)
**Branch**: develop
**Commit**: $(git rev-parse --short HEAD)

### Changes Included
$(git log --oneline origin/main..develop | head -10)

### Testing Status
- [ ] Smoke tests passed
- [ ] Manual verification complete
- [ ] Ready for QA

### Known Issues
- None

### Next Steps
1. QA team to test
2. Stakeholder review
3. Schedule production deploy" \
  --label "deployment,staging"
```

### 6.2 Notify Team

```
📦 Staging Deployment Complete

🔗 URL: https://staging.example.com
📝 Changes: <summary>
✅ Status: Ready for QA

Please test and report any issues.
```

---

## Step 7: QA Handoff

### 7.1 Create QA Ticket

// turbo
```bash
gh issue create \
  --title "[QA] Staging v<version> - Ready for Testing" \
  --body "## QA Testing Request

**Staging URL**: https://staging.example.com
**Deploy Date**: $(date)

### Features to Test
- [ ] <Feature 1>
- [ ] <Feature 2>
- [ ] <Feature 3>

### Regression Areas
- [ ] Authentication
- [ ] Core workflows
- [ ] Data integrity

### Test Accounts
- Admin: admin@staging.example.com
- User: user@staging.example.com

### Deadline
<date>

### Reporting
Please report issues as GitHub issues with label 'staging-bug'" \
  --label "qa,testing,staging"
```

---

## Rollback Procedure

If issues are found:

### Quick Rollback

// turbo
```bash
# Rollback to previous deployment
vercel rollback <previous-deployment-url>
```

### Database Rollback

```bash
# Run rollback migration
psql $STAGING_DATABASE_URL < migrations/<version>_ROLLBACK.sql
```

### Notify Team

```
⚠️ Staging Rollback Initiated

Reason: <reason>
Previous Version: <version>
Rollback To: <version>

Investigation in progress.
```

---

## Quick Reference

```bash
# Pre-deploy checks
npm run test && npm run lint && npm run build

# Deploy to staging
vercel --env staging
# or
git push origin develop

# Run smoke tests
npx playwright test e2e/smoke/

# Check deployment
vercel ls

# Rollback
vercel rollback <url>
```

---

## Staging Deployment Checklist

```markdown
## Pre-Deployment
- [ ] All tests pass
- [ ] Lint passes
- [ ] Build succeeds
- [ ] Migrations reviewed

## Deployment
- [ ] Migrations applied
- [ ] Environment variables verified
- [ ] Deployment successful

## Post-Deployment
- [ ] Smoke tests pass
- [ ] Manual verification complete
- [ ] No console errors
- [ ] Performance acceptable

## Communication
- [ ] Team notified
- [ ] QA ticket created
- [ ] Stakeholders informed
```

---

## Troubleshooting

### Build Fails
1. Check build logs: `vercel logs`
2. Verify environment variables
3. Check for missing dependencies

### Migrations Fail
1. Check migration syntax
2. Verify database connection
3. Check for conflicts with existing data

### App Crashes
1. Check error logs
2. Verify environment configuration
3. Check for missing secrets

### Performance Issues
1. Check database queries
2. Review API response times
3. Check for memory leaks

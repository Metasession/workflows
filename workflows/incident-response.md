---
description: Respond to production incidents with structured communication and resolution
---

# Incident Response Workflow

This workflow guides you through responding to production incidents with structured communication, resolution steps, and post-incident analysis.

## Prerequisites

- Incident detected or reported
- Access to monitoring and logging systems
- Communication channels available
- On-call rotation defined

---

## Step 1: Incident Detection

### 1.1 Detection Sources

| Source | Examples |
|--------|----------|
| **Monitoring** | Error rate spike, latency increase, downtime |
| **Alerts** | PagerDuty, Sentry, CloudWatch |
| **User Reports** | Support tickets, social media |
| **Internal** | Team member notices issue |

### 1.2 Initial Assessment

```markdown
## Incident Initial Assessment

**Time Detected**: <timestamp>
**Detection Source**: <source>
**Symptoms**: <what's happening>
**Affected Systems**: <systems>
**User Impact**: <description>
```

---

## Step 2: Declare Incident

### 2.1 Severity Classification

| Severity | Criteria | Response Time |
|----------|----------|---------------|
| **SEV1** | Complete outage, data loss, security breach | Immediate, all hands |
| **SEV2** | Major feature down, significant degradation | < 15 min, on-call + backup |
| **SEV3** | Minor feature issue, limited impact | < 1 hour, on-call |
| **SEV4** | Cosmetic, minimal impact | Next business day |

### 2.2 Create Incident Channel

```
🚨 INCIDENT DECLARED - SEV<level>

**Incident**: <brief description>
**Impact**: <user impact>
**Status**: Investigating

**Incident Commander**: @<name>
**Communication Lead**: @<name>

Updates every 15 minutes.
```

### 2.3 Create Incident Issue

// turbo
```bash
gh issue create \
  --title "🚨 [INCIDENT] SEV<level>: <brief-description>" \
  --body "## Incident Report

**Status**: 🔴 Active
**Severity**: SEV<level>
**Detected**: $(date)
**Incident Commander**: @<name>

### Impact
<description of user impact>

### Symptoms
- <symptom 1>
- <symptom 2>

### Timeline
| Time | Event |
|------|-------|
| $(date) | Incident detected |

### Current Status
Investigating...

### Actions Taken
- [ ] <action>

### Communication
- [ ] Status page updated
- [ ] Stakeholders notified" \
  --label "incident,SEV<level>,active"
```

---

## Step 3: Assemble Response Team

### 3.1 Roles

| Role | Responsibility |
|------|----------------|
| **Incident Commander** | Coordinates response, makes decisions |
| **Technical Lead** | Leads investigation and fix |
| **Communication Lead** | Updates stakeholders |
| **Scribe** | Documents timeline and actions |

### 3.2 Notify Team

```
@channel INCIDENT RESPONSE TEAM ASSEMBLED

SEV<level>: <description>

Roles:
- IC: @<name>
- Tech Lead: @<name>
- Comms: @<name>
- Scribe: @<name>

Please join #incident-<id> immediately.
```

---

## Step 4: Investigate

### 4.1 Gather Data

// turbo
```bash
# Check recent deployments
git log --oneline -10

# Check error logs
# Access your logging system (Sentry, CloudWatch, etc.)
```

### 4.2 Investigation Checklist

- [ ] Check error tracking (Sentry, LogRocket)
- [ ] Review recent deployments
- [ ] Check database status
- [ ] Review third-party service status
- [ ] Check infrastructure metrics
- [ ] Review recent code changes

### 4.3 Identify Root Cause

```markdown
## Root Cause Analysis

**Hypothesis**: <what we think happened>
**Evidence**: <supporting data>
**Confidence**: High / Medium / Low
```

---

## Step 5: Mitigate

### 5.1 Mitigation Options

| Option | Speed | Risk | When to Use |
|--------|-------|------|-------------|
| **Rollback** | Fast | Low | Recent deploy caused issue |
| **Feature Flag** | Fast | Low | Specific feature broken |
| **Hotfix** | Medium | Medium | Quick code fix possible |
| **Scale Up** | Fast | Low | Capacity issue |
| **Failover** | Fast | Medium | Infrastructure failure |

### 5.2 Execute Mitigation

```markdown
## Mitigation Plan

**Action**: <what we're doing>
**Expected Outcome**: <what should happen>
**Rollback Plan**: <if this doesn't work>
**ETA**: <time estimate>
```

### 5.3 Verify Mitigation

- [ ] Error rate returning to normal
- [ ] User-facing functionality restored
- [ ] Monitoring shows improvement
- [ ] No new errors introduced

---

## Step 6: Communicate

### 6.1 Status Page Update

```markdown
## Incident Update - <timestamp>

**Status**: Investigating / Identified / Monitoring / Resolved
**Impact**: <description>

We are aware of issues affecting <service>. Our team is actively investigating.

Next update in 15 minutes.
```

### 6.2 Stakeholder Updates

```
📊 INCIDENT UPDATE - <timestamp>

**Status**: <status>
**Impact**: <current impact>
**Progress**: <what we've done>
**ETA**: <estimated resolution>

Next update: <time>
```

### 6.3 Update Frequency

| Severity | Update Frequency |
|----------|------------------|
| SEV1 | Every 15 minutes |
| SEV2 | Every 30 minutes |
| SEV3 | Every hour |
| SEV4 | As needed |

---

## Step 7: Resolve

### 7.1 Confirm Resolution

- [ ] All symptoms resolved
- [ ] Monitoring shows normal metrics
- [ ] User reports stopped
- [ ] Team confirms functionality

### 7.2 Close Incident

```
✅ INCIDENT RESOLVED

**Duration**: <start> to <end> (<duration>)
**Root Cause**: <brief description>
**Resolution**: <what fixed it>

Post-mortem scheduled for <date/time>.

Thank you to everyone who helped respond.
```

### 7.3 Update Issue

// turbo
```bash
gh issue comment <issue-number> --body "## Incident Resolved ✅

**Resolved At**: $(date)
**Duration**: <duration>
**Root Cause**: <cause>
**Resolution**: <fix>

### Final Timeline
| Time | Event |
|------|-------|
| <time> | Incident detected |
| <time> | Team assembled |
| <time> | Root cause identified |
| <time> | Mitigation applied |
| <time> | Incident resolved |

### Next Steps
- [ ] Post-mortem scheduled
- [ ] Action items created
- [ ] Documentation updated"

gh issue edit <issue-number> --remove-label "active" --add-label "resolved"
```

---

## Step 8: Post-Incident

### 8.1 Schedule Post-Mortem

Within 24-48 hours of resolution:

// turbo
```bash
gh issue create \
  --title "[Post-Mortem] SEV<level>: <incident-title> - $(date +%Y-%m-%d)" \
  --body "## Post-Mortem

**Incident**: #<incident-issue>
**Date**: <date>
**Duration**: <duration>
**Severity**: SEV<level>

### Summary
<brief summary>

### Timeline
<detailed timeline>

### Root Cause
<detailed root cause analysis>

### Contributing Factors
- <factor 1>
- <factor 2>

### What Went Well
- <positive 1>
- <positive 2>

### What Went Wrong
- <issue 1>
- <issue 2>

### Action Items
- [ ] <action 1> - @<owner> - Due: <date>
- [ ] <action 2> - @<owner> - Due: <date>

### Lessons Learned
- <lesson 1>
- <lesson 2>

### Prevention Measures
- <measure 1>
- <measure 2>" \
  --label "post-mortem,incident"
```

### 8.2 Post-Mortem Meeting Agenda

```markdown
## Post-Mortem Meeting

**Incident**: <title>
**Date**: <meeting date>
**Attendees**: <list>

### Agenda (60 min)
1. **Timeline Review** (15 min)
   - Walk through what happened
   
2. **Root Cause Analysis** (15 min)
   - 5 Whys analysis
   
3. **What Went Well** (10 min)
   - Celebrate successes
   
4. **What Went Wrong** (10 min)
   - Identify improvements
   
5. **Action Items** (10 min)
   - Assign owners and due dates

### Ground Rules
- Blameless culture
- Focus on systems, not people
- Constructive feedback only
```

---

## Quick Reference

```bash
# Create incident issue
gh issue create --title "🚨 [INCIDENT] SEV<level>: <title>" --label "incident,active"

# Update incident
gh issue comment <number> --body "<update>"

# Close incident
gh issue edit <number> --remove-label "active" --add-label "resolved"
gh issue close <number>

# Create post-mortem
gh issue create --title "[Post-Mortem] <incident>" --label "post-mortem"
```

---

## Incident Response Checklist

```markdown
## Incident Response Checklist

### Detection & Declaration
- [ ] Incident detected
- [ ] Severity assessed
- [ ] Incident declared
- [ ] Issue created
- [ ] Team notified

### Response
- [ ] Incident Commander assigned
- [ ] Response team assembled
- [ ] Investigation started
- [ ] Status page updated

### Investigation
- [ ] Logs reviewed
- [ ] Recent changes checked
- [ ] Root cause identified
- [ ] Mitigation plan created

### Mitigation
- [ ] Mitigation executed
- [ ] Resolution verified
- [ ] Monitoring confirmed normal

### Communication
- [ ] Stakeholders updated
- [ ] Status page updated
- [ ] Resolution announced

### Post-Incident
- [ ] Incident closed
- [ ] Post-mortem scheduled
- [ ] Action items created
- [ ] Documentation updated
```

---

## Escalation Matrix

| Severity | 0-15 min | 15-30 min | 30-60 min | 60+ min |
|----------|----------|-----------|-----------|---------|
| SEV1 | On-call | Tech Lead + EM | VP Eng | CTO |
| SEV2 | On-call | Tech Lead | EM | VP Eng |
| SEV3 | On-call | Tech Lead | - | EM |
| SEV4 | On-call | - | - | - |

---

## Best Practices

1. **Stay Calm**: Panic doesn't help
2. **Communicate Early**: Over-communicate during incidents
3. **Document Everything**: Timeline is crucial
4. **Focus on Mitigation**: Fix first, investigate later
5. **Blameless Culture**: Focus on systems, not people
6. **Learn and Improve**: Every incident is a learning opportunity
7. **Practice**: Run incident drills regularly
8. **Automate**: Reduce manual steps where possible

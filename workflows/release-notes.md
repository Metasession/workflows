---
description: Create user-friendly release notes for external communication
---

# Release Notes Workflow

This workflow guides you through creating user-friendly release notes for external communication to customers, stakeholders, and the public.

## Prerequisites

- Changelog entries for the release
- Understanding of user impact
- Marketing/product input (if applicable)

---

## Step 1: Understand the Audience

### 1.1 Release Notes vs Changelog

| Aspect | Changelog | Release Notes |
|--------|-----------|---------------|
| **Audience** | Developers | End users |
| **Tone** | Technical | User-friendly |
| **Detail** | Implementation | Benefits |
| **Format** | Structured | Narrative |
| **Focus** | What changed | Why it matters |

### 1.2 Audience Segments

| Segment | Focus |
|---------|-------|
| **End Users** | New features, UX improvements |
| **Admins** | Configuration, security, compliance |
| **Developers** | API changes, integrations |
| **Executives** | Business value, ROI |

---

## Step 2: Gather Information

### 2.1 From Changelog

Extract user-facing changes:
- New features (Added)
- Improvements (Changed)
- Bug fixes (Fixed)
- Security updates (Security)

### 2.2 From Product Team

- Feature names and descriptions
- Marketing messaging
- Screenshots/videos
- User benefits

### 2.3 From Support

- Common issues addressed
- Frequently requested features
- Known issues resolved

---

## Step 3: Write Release Notes

### 3.1 Release Notes Template

```markdown
# Release Notes: v1.5.0

**Release Date**: January 15, 2024

---

## 🎉 What's New

### Video Interviews
Record and review video responses from candidates directly in the platform. Set custom questions, time limits, and review recordings at your convenience.

![Video Interview Screenshot](images/video-interview.png)

**How to use:**
1. Go to Job Settings → Interview Questions
2. Add your questions with time limits
3. Candidates record responses when applying
4. Review videos in the Candidate Profile

### Bulk Candidate Import
Save hours of manual data entry by importing candidates in bulk via CSV.

**Features:**
- Upload CSV with candidate data
- Attach resumes automatically
- Intelligent file matching
- Import up to 100 candidates at once

[Learn more →](docs/bulk-import-guide.md)

---

## ✨ Improvements

### Redesigned Dashboard
- **Cleaner layout**: Key metrics at a glance
- **Faster loading**: 40% improvement in load time
- **Mobile friendly**: Full functionality on mobile devices

### Enhanced Search
- Search across all candidate fields
- Filter by multiple criteria
- Save and share search filters

---

## 🐛 Bug Fixes

- **Login redirect**: Fixed issue where users were sometimes redirected to the wrong page after login
- **Filter persistence**: Filters now stay applied when navigating between pages
- **Email notifications**: Resolved delay in sending interview reminder emails

---

## 🔒 Security Updates

- Enhanced input validation across all forms
- Improved session management
- Updated dependencies to address known vulnerabilities

---

## 📝 Notes

### Breaking Changes
None in this release.

### Known Issues
- Video recording may not work in Safari 14 or earlier. Please use Chrome or Firefox.

### Deprecations
- Legacy API v1 will be removed in v2.0. Please migrate to v2 by March 2024.

---

## 🙏 Thank You

Special thanks to our users who provided feedback and feature requests:
- @user1 for suggesting bulk import
- @user2 for reporting the login redirect issue

---

## 📚 Resources

- [Full Changelog](CHANGELOG.md)
- [Documentation](docs/)
- [API Reference](docs/api/)
- [Support](mailto:support@example.com)

---

**Questions?** Contact us at support@example.com or visit our [Help Center](https://help.example.com).
```

---

## Step 4: Writing Guidelines

### 4.1 Tone and Style

| Do | Don't |
|----|-------|
| Use plain language | Use jargon |
| Focus on benefits | List technical details |
| Be concise | Be verbose |
| Use active voice | Use passive voice |
| Include visuals | Text-only walls |

### 4.2 Feature Descriptions

**Before (Technical):**
> Added JSONB column for interview_questions with GIN index and Zod validation schema.

**After (User-Friendly):**
> **Video Interviews**: Now you can add custom interview questions to job postings. Candidates record video responses, and you can review them anytime.

### 4.3 Bug Fix Descriptions

**Before (Technical):**
> Fixed race condition in auth middleware causing incorrect redirect after OAuth callback.

**After (User-Friendly):**
> **Login redirect**: Fixed an issue where some users were redirected to the wrong page after logging in.

---

## Step 5: Add Visuals

### 5.1 Types of Visuals

| Type | When to Use |
|------|-------------|
| **Screenshots** | New UI features |
| **GIFs** | Interactive features |
| **Videos** | Complex workflows |
| **Diagrams** | Architecture changes |

### 5.2 Screenshot Guidelines

- Capture at consistent resolution
- Highlight new elements
- Remove sensitive data
- Use consistent styling

---

## Step 6: Review and Approve

### 6.1 Review Checklist

- [ ] Accurate and complete
- [ ] User-friendly language
- [ ] No technical jargon
- [ ] Visuals included
- [ ] Links working
- [ ] Spelling/grammar checked

### 6.2 Stakeholder Review

- [ ] Product Manager
- [ ] Marketing (if public)
- [ ] Support (for FAQ preparation)
- [ ] Legal (if compliance-related)

---

## Step 7: Publish Release Notes

### 7.1 Publication Channels

| Channel | Format | Audience |
|---------|--------|----------|
| **GitHub Release** | Markdown | Developers |
| **Blog Post** | HTML | Public |
| **In-App** | Modal/Banner | Users |
| **Email** | HTML | Subscribers |
| **Social Media** | Short form | Public |

### 7.2 GitHub Release

// turbo
```bash
gh release create v1.5.0 \
  --title "v1.5.0 - Video Interviews & Bulk Import" \
  --notes-file RELEASE_NOTES.md
```

### 7.3 In-App Announcement

```typescript
// components/ReleaseAnnouncement.tsx
const ReleaseAnnouncement = () => (
  <Dialog>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>🎉 What's New in v1.5.0</DialogTitle>
      </DialogHeader>
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold">Video Interviews</h3>
          <p>Add video questions to job postings and review candidate responses.</p>
        </div>
        <div>
          <h3 className="font-semibold">Bulk Import</h3>
          <p>Import up to 100 candidates at once via CSV.</p>
        </div>
        <Button asChild>
          <a href="/docs/release-notes/v1.5.0">Learn More</a>
        </Button>
      </div>
    </DialogContent>
  </Dialog>
);
```

---

## Step 8: Email Announcement

### 8.1 Email Template

```markdown
Subject: 🚀 New in [Product]: Video Interviews & More

Hi [Name],

We're excited to announce new features that make hiring even easier!

## 🎥 Video Interviews
Add custom interview questions to job postings. Candidates record video responses, and you review them on your schedule.

[Try Video Interviews →]

## 📥 Bulk Import
Import candidates in bulk via CSV. Upload your data and resumes, and we'll do the rest.

[Learn How →]

## More Improvements
- Redesigned dashboard with faster loading
- Enhanced search and filtering
- Bug fixes and security updates

[See Full Release Notes →]

Questions? Reply to this email or visit our Help Center.

Best,
The [Product] Team
```

---

## Quick Reference

```bash
# Create GitHub release with notes
gh release create v<version> \
  --title "v<version> - <headline>" \
  --notes-file RELEASE_NOTES.md

# Generate release notes from PRs
gh api repos/{owner}/{repo}/releases/generate-notes \
  -f tag_name="v<version>" \
  -f previous_tag_name="v<prev-version>"
```

---

## Release Notes Checklist

```markdown
## Release Notes Checklist

### Content
- [ ] All user-facing changes included
- [ ] Benefits clearly explained
- [ ] Technical jargon removed
- [ ] Breaking changes highlighted
- [ ] Known issues documented

### Visuals
- [ ] Screenshots for new features
- [ ] GIFs for interactive features
- [ ] Consistent styling

### Quality
- [ ] Spelling/grammar checked
- [ ] Links verified
- [ ] Dates correct
- [ ] Version numbers accurate

### Review
- [ ] Product Manager approved
- [ ] Marketing approved (if public)
- [ ] Legal approved (if needed)

### Publication
- [ ] GitHub release created
- [ ] Blog post published
- [ ] Email sent
- [ ] In-app announcement live
- [ ] Social media posted
```

---

## Release Notes Templates

### Major Release

```markdown
# v2.0 - [Headline]

We're thrilled to announce v2.0, our biggest release yet!

## Highlights
- **Feature 1**: Description
- **Feature 2**: Description
- **Feature 3**: Description

## What's New
[Detailed feature descriptions with visuals]

## Migration Guide
[For breaking changes]

## Thank You
[Acknowledgments]
```

### Minor Release

```markdown
# v1.5.0 - [Headline]

This release brings [summary of improvements].

## New Features
[Feature descriptions]

## Improvements
[Enhancement descriptions]

## Bug Fixes
[Fix descriptions]
```

### Patch Release

```markdown
# v1.5.1 - Bug Fixes

This patch release addresses the following issues:

- Fixed [issue 1]
- Fixed [issue 2]
- Fixed [issue 3]

No new features or breaking changes.
```

---

## Best Practices

1. **Lead with Value**: Start with what users care about most
2. **Be Visual**: Screenshots and GIFs increase engagement
3. **Keep It Scannable**: Use headers, bullets, and short paragraphs
4. **Link to Details**: Provide links for those who want more
5. **Acknowledge Contributors**: Thank users who reported issues
6. **Be Honest**: Document known issues and limitations
7. **Time It Right**: Publish when users are most likely to see it
8. **Follow Up**: Monitor feedback and address questions

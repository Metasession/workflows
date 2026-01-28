---
description: Generate and maintain changelog entries for releases
---

# Changelog Workflow

This workflow guides you through generating and maintaining changelog entries following the Keep a Changelog format and Semantic Versioning.

## Prerequisites

- Commits following Conventional Commits format
- Access to the repository
- Understanding of changes since last release

---

## Step 1: Understand Changelog Format

### 1.1 Keep a Changelog Format

```markdown
# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.2.0] - 2024-01-15

### Added
- New feature description

### Changed
- Changed behavior description

### Deprecated
- Soon-to-be removed feature

### Removed
- Removed feature description

### Fixed
- Bug fix description

### Security
- Security fix description
```

### 1.2 Change Categories

| Category | Description | Example |
|----------|-------------|---------|
| **Added** | New features | "Add video interview support" |
| **Changed** | Changes to existing features | "Update dashboard layout" |
| **Deprecated** | Features to be removed | "Deprecate legacy API v1" |
| **Removed** | Removed features | "Remove unused analytics" |
| **Fixed** | Bug fixes | "Fix login redirect issue" |
| **Security** | Security fixes | "Fix XSS vulnerability" |

---

## Step 2: Gather Changes

### 2.1 Get Commits Since Last Release

// turbo
```bash
git log --oneline $(git describe --tags --abbrev=0)..HEAD
```

### 2.2 Parse Conventional Commits

// turbo
```bash
# Get all commits with types
git log --oneline $(git describe --tags --abbrev=0)..HEAD | grep -E "^[a-f0-9]+ (feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)"
```

### 2.3 Categorize by Type

| Commit Type | Changelog Category |
|-------------|-------------------|
| `feat` | Added |
| `fix` | Fixed |
| `perf` | Changed (Performance) |
| `refactor` | Changed |
| `docs` | (Usually not included) |
| `security` | Security |
| `deprecate` | Deprecated |
| `remove` | Removed |

---

## Step 3: Determine Version

### 3.1 Semantic Versioning

| Change Type | Version Bump | Example |
|-------------|--------------|---------|
| Breaking changes | MAJOR (X.0.0) | 1.0.0 → 2.0.0 |
| New features | MINOR (0.X.0) | 1.0.0 → 1.1.0 |
| Bug fixes | PATCH (0.0.X) | 1.0.0 → 1.0.1 |

### 3.2 Check for Breaking Changes

// turbo
```bash
git log --oneline $(git describe --tags --abbrev=0)..HEAD | grep -i "breaking\|BREAKING"
```

### 3.3 Determine New Version

```bash
# Current version
CURRENT=$(git describe --tags --abbrev=0)
echo "Current version: $CURRENT"

# Determine next version based on changes
# MAJOR: Breaking changes
# MINOR: New features (feat commits)
# PATCH: Bug fixes only
```

---

## Step 4: Write Changelog Entry

### 4.1 Entry Template

```markdown
## [X.Y.Z] - YYYY-MM-DD

### Added
- **Feature Name**: Brief description of the new feature ([#123](link))
- **Another Feature**: Description ([#124](link))

### Changed
- **Component Name**: What changed and why ([#125](link))

### Fixed
- **Bug Title**: What was fixed ([#126](link))

### Security
- **Vulnerability**: What was patched ([#127](link))
```

### 4.2 Writing Guidelines

- Start with a verb (Add, Fix, Update, Remove)
- Be concise but descriptive
- Link to issues/PRs
- Group related changes
- Highlight breaking changes

### 4.3 Example Entry

```markdown
## [1.5.0] - 2024-01-15

### Added
- **Video Interviews**: Candidates can now record video responses to interview questions ([#156](https://github.com/org/repo/pull/156))
- **Bulk Import**: Import multiple candidates via CSV upload ([#162](https://github.com/org/repo/pull/162))
- **Dark Mode**: Full dark mode support across all pages ([#158](https://github.com/org/repo/pull/158))

### Changed
- **Dashboard**: Redesigned dashboard with improved analytics cards ([#160](https://github.com/org/repo/pull/160))
- **API Response Format**: Standardized all API responses to use `{ success, data, error }` format ([#155](https://github.com/org/repo/pull/155))

### Fixed
- **Login Redirect**: Fixed issue where users were redirected to wrong page after login ([#159](https://github.com/org/repo/pull/159))
- **Filter Reset**: Filters now properly reset when switching between views ([#161](https://github.com/org/repo/pull/161))

### Security
- **XSS Prevention**: Added input sanitization to prevent XSS attacks in user-generated content ([#157](https://github.com/org/repo/pull/157))

### Breaking Changes
- API v1 endpoints have been removed. Please migrate to v2. See [Migration Guide](docs/migration-v2.md).
```

---

## Step 5: Update CHANGELOG.md

### 5.1 Add New Entry

```bash
# Open CHANGELOG.md and add new entry after [Unreleased]
```

### 5.2 Move Unreleased to New Version

```markdown
## [Unreleased]
<!-- New unreleased changes go here -->

## [1.5.0] - 2024-01-15
<!-- Previous unreleased content moved here -->
```

### 5.3 Update Links

```markdown
<!-- At bottom of CHANGELOG.md -->
[Unreleased]: https://github.com/org/repo/compare/v1.5.0...HEAD
[1.5.0]: https://github.com/org/repo/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/org/repo/compare/v1.3.0...v1.4.0
```

---

## Step 6: Automate Changelog Generation

### 6.1 Using Conventional Changelog

```bash
# Install
npm install -g conventional-changelog-cli

# Generate changelog
conventional-changelog -p angular -i CHANGELOG.md -s
```

### 6.2 Using GitHub CLI

// turbo
```bash
# Generate release notes from PRs
gh api repos/{owner}/{repo}/releases/generate-notes \
  -f tag_name="v1.5.0" \
  -f target_commitish="main" \
  -f previous_tag_name="v1.4.0" | jq -r '.body'
```

---

## Step 7: Commit Changelog

### 7.1 Commit Message

```bash
git add CHANGELOG.md
git commit -m "docs(changelog): add v1.5.0 release notes

- Document new features: video interviews, bulk import, dark mode
- Document bug fixes and security patches
- Update comparison links"
```

### 7.2 Include in Release PR

Changelog update should be part of the release PR.

---

## Step 8: Create GitHub Release

### 8.1 Create Release with Notes

// turbo
```bash
gh release create v1.5.0 \
  --title "v1.5.0" \
  --notes-file RELEASE_NOTES.md
```

### 8.2 Or Use Changelog Content

// turbo
```bash
# Extract latest version from CHANGELOG.md
gh release create v1.5.0 \
  --title "v1.5.0" \
  --notes "$(sed -n '/## \[1.5.0\]/,/## \[1.4.0\]/p' CHANGELOG.md | head -n -1)"
```

---

## Quick Reference

```bash
# Get commits since last tag
git log --oneline $(git describe --tags --abbrev=0)..HEAD

# Get current version
git describe --tags --abbrev=0

# Generate conventional changelog
conventional-changelog -p angular -i CHANGELOG.md -s

# Create GitHub release
gh release create v<version> --title "v<version>" --notes "<notes>"
```

---

## Changelog Checklist

```markdown
## Changelog Update Checklist

### Preparation
- [ ] Identified all changes since last release
- [ ] Categorized changes (Added, Changed, Fixed, etc.)
- [ ] Determined version number
- [ ] Checked for breaking changes

### Writing
- [ ] Entry follows Keep a Changelog format
- [ ] Each item starts with a verb
- [ ] Issues/PRs linked
- [ ] Breaking changes highlighted

### Quality
- [ ] Spelling/grammar checked
- [ ] Links verified
- [ ] Dates correct
- [ ] Version numbers consistent

### Publishing
- [ ] CHANGELOG.md updated
- [ ] Comparison links updated
- [ ] Committed with release
- [ ] GitHub release created
```

---

## Changelog Template

```markdown
# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

### Changed

### Deprecated

### Removed

### Fixed

### Security

## [1.0.0] - YYYY-MM-DD

### Added
- Initial release

[Unreleased]: https://github.com/org/repo/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/org/repo/releases/tag/v1.0.0
```

---

## Best Practices

1. **Update Continuously**: Add to Unreleased as you merge PRs
2. **Be User-Focused**: Write for users, not developers
3. **Link Everything**: Issues, PRs, migration guides
4. **Highlight Breaking Changes**: Make them impossible to miss
5. **Keep It Readable**: Use consistent formatting
6. **Include Dates**: Always include release dates
7. **Version Links**: Maintain comparison links at bottom
8. **Don't Include**: Internal refactors, dependency bumps (unless significant)

---
description: Safely refactor code following best practices with proper testing and documentation
---

# Refactoring Workflow

This workflow guides you through safely refactoring code while maintaining functionality, improving quality, and ensuring no regressions.

## Prerequisites

- Clear refactoring goal identified
- Existing tests pass (or will be added)
- Access to the codebase
- Understanding of the code to be refactored

---

## Step 1: Define Refactoring Scope

### 1.1 Identify the Goal

| Refactoring Type | Goal | Risk Level |
|------------------|------|------------|
| **Rename** | Improve naming clarity | Low |
| **Extract** | Break down large functions/classes | Low-Medium |
| **Inline** | Remove unnecessary abstraction | Low |
| **Move** | Better organize code location | Medium |
| **Simplify** | Reduce complexity | Medium |
| **Restructure** | Change architecture | High |

### 1.2 Define Success Criteria

- [ ] All existing tests pass
- [ ] No new bugs introduced
- [ ] Code is more readable/maintainable
- [ ] Performance is not degraded
- [ ] No breaking changes (or documented if intentional)

---

## Step 2: Ensure Test Coverage

### 2.1 Check Current Coverage

// turbo
```bash
npm run test -- --coverage --collectCoverageFrom="<file-pattern>"
```

### 2.2 Add Missing Tests

Before refactoring, ensure adequate test coverage:

```typescript
// Characterization tests - capture current behavior
describe('CurrentBehavior', () => {
  it('should behave exactly as it does now', () => {
    const result = functionToRefactor(input);
    expect(result).toMatchSnapshot(); // or specific assertions
  });
});
```

### 2.3 Run Tests

// turbo
```bash
npm run test
```

**All tests must pass before proceeding.**

---

## Step 3: Create Refactoring Branch

// turbo
```bash
git checkout develop
git pull origin develop
git checkout -b refactor/<scope>-<description>
```

Examples:
- `refactor/extract-auth-service`
- `refactor/simplify-application-form`
- `refactor/rename-user-to-candidate`

---

## Step 4: Apply Refactoring Patterns

### 4.1 Extract Function

**Before:**
```typescript
function processApplication(app: Application) {
  // 50 lines of validation
  // 30 lines of processing
  // 20 lines of notification
}
```

**After:**
```typescript
function processApplication(app: Application) {
  validateApplication(app);
  const result = processApplicationData(app);
  notifyStakeholders(app, result);
}

function validateApplication(app: Application) { /* ... */ }
function processApplicationData(app: Application) { /* ... */ }
function notifyStakeholders(app: Application, result: Result) { /* ... */ }
```

### 4.2 Extract Component

**Before:**
```tsx
function Dashboard() {
  return (
    <div>
      {/* 100 lines of stats */}
      {/* 100 lines of charts */}
      {/* 100 lines of tables */}
    </div>
  );
}
```

**After:**
```tsx
function Dashboard() {
  return (
    <div>
      <StatsSection />
      <ChartsSection />
      <TablesSection />
    </div>
  );
}
```

### 4.3 Extract Service

**Before:**
```typescript
// Logic scattered across components
const { data } = await supabase.from('jobs').select('*');
```

**After:**
```typescript
// Centralized service
class JobService {
  static async getAll() {
    const { data, error } = await supabase.from('jobs').select('*');
    if (error) throw error;
    return data;
  }
}
```

### 4.4 Simplify Conditionals

**Before:**
```typescript
if (user.role === 'admin' || user.role === 'super_admin' || user.role === 'owner') {
  // do something
}
```

**After:**
```typescript
const ADMIN_ROLES = ['admin', 'super_admin', 'owner'] as const;
if (ADMIN_ROLES.includes(user.role)) {
  // do something
}
```

### 4.5 Replace Magic Numbers/Strings

**Before:**
```typescript
if (retryCount > 3) { /* ... */ }
setTimeout(callback, 5000);
```

**After:**
```typescript
const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 5000;

if (retryCount > MAX_RETRIES) { /* ... */ }
setTimeout(callback, RETRY_DELAY_MS);
```

---

## Step 5: Incremental Changes

### 5.1 Small Commits

Make small, focused commits:

```bash
git add <specific-files>
git commit -m "refactor(<scope>): extract validation logic

- Move validation to separate function
- Add input validation types
- No behavior change"
```

### 5.2 Run Tests After Each Change

// turbo
```bash
npm run test
```

### 5.3 Verify No Regressions

// turbo
```bash
npm run lint
npm run type-check
npm run build
```

---

## Step 6: Update Imports and References

### 6.1 Find All References

// turbo
```bash
git grep -n "<old-name>" --include="*.ts" --include="*.tsx"
```

### 6.2 Update Imports

```typescript
// Before
import { oldFunction } from '@/lib/utils/oldFile';

// After
import { newFunction } from '@/lib/utils/newFile';
```

### 6.3 Verify No Broken Imports

// turbo
```bash
npm run type-check
```

---

## Step 7: Performance Verification

### 7.1 Check Bundle Size (Frontend)

```bash
npm run build
# Check .next/analyze or build output
```

### 7.2 Check for Memory Leaks

- Verify cleanup in useEffect hooks
- Check for event listener cleanup
- Verify subscription cleanup

### 7.3 Benchmark Critical Paths

```typescript
console.time('operation');
await criticalOperation();
console.timeEnd('operation');
```

---

## Step 8: Documentation Updates

### 8.1 Update Comments

Remove outdated comments, add new ones where needed:

```typescript
/**
 * Processes an application through the hiring pipeline.
 * 
 * @param app - The application to process
 * @returns ProcessingResult with status and next steps
 * @throws ValidationError if application is invalid
 */
function processApplication(app: Application): ProcessingResult {
  // ...
}
```

### 8.2 Update README if Needed

If file structure or usage changed, update documentation.

### 8.3 Create Migration Notes

For breaking changes:

```markdown
## Migration Guide

### Breaking Changes

#### `oldFunction` renamed to `newFunction`

**Before:**
```typescript
import { oldFunction } from '@/lib/utils';
oldFunction(arg);
```

**After:**
```typescript
import { newFunction } from '@/lib/utils';
newFunction(arg);
```
```

---

## Step 9: Final Verification

### 9.1 Run Full Test Suite

// turbo
```bash
npm run test -- --coverage
```

### 9.2 Run All Checks

// turbo
```bash
npm run lint && npm run type-check && npm run build
```

### 9.3 Manual Testing

- [ ] Test affected features manually
- [ ] Verify UI looks correct
- [ ] Check console for errors
- [ ] Test edge cases

---

## Step 10: Create Pull Request

// turbo
```bash
git push -u origin refactor/<scope>-<description>
```

// turbo
```bash
gh pr create \
  --title "refactor(<scope>): <description>" \
  --body "## Refactoring Summary

### Goal
<What improvement does this refactoring achieve?>

### Changes Made
- <Change 1>
- <Change 2>
- <Change 3>

### Type of Refactoring
- [ ] Extract (function, component, service)
- [ ] Rename (improve naming)
- [ ] Simplify (reduce complexity)
- [ ] Move (reorganize)
- [ ] Restructure (architecture change)

### Breaking Changes
<None / List breaking changes>

### Testing
- [ ] All existing tests pass
- [ ] New tests added for extracted code
- [ ] Manual testing completed
- [ ] Coverage maintained or improved

### Performance
- [ ] No performance regression
- [ ] Bundle size unchanged or reduced

### Checklist
- [ ] No behavior changes (unless intentional)
- [ ] All imports updated
- [ ] Documentation updated
- [ ] No console errors" \
  --label "refactor,tech-debt"
```

---

## Quick Reference

```bash
# Create refactoring branch
git checkout -b refactor/<scope>-<description>

# Check coverage before refactoring
npm run test -- --coverage

# Find all references
git grep -n "<pattern>" --include="*.ts" --include="*.tsx"

# Verify after each change
npm run test && npm run lint && npm run type-check

# Small, focused commits
git commit -m "refactor(<scope>): <specific-change>"

# Create PR
gh pr create --title "refactor(<scope>): <description>"
```

---

## Refactoring Checklist

```markdown
## Pre-Refactoring
- [ ] Goal clearly defined
- [ ] Tests exist and pass
- [ ] Scope is manageable (< 500 lines)

## During Refactoring
- [ ] Small, incremental changes
- [ ] Tests run after each change
- [ ] No behavior changes (unless intentional)

## Post-Refactoring
- [ ] All tests pass
- [ ] Lint/type-check pass
- [ ] Build succeeds
- [ ] Manual testing done
- [ ] Documentation updated
- [ ] PR created with clear description
```

---

## Common Refactoring Smells to Address

| Smell | Refactoring |
|-------|-------------|
| Long function (> 50 lines) | Extract function |
| Long file (> 500 lines) | Extract module/component |
| Duplicate code | Extract and reuse |
| Magic numbers/strings | Extract constants |
| Deep nesting | Early returns, extract |
| God class | Split responsibilities |
| Feature envy | Move method |
| Primitive obsession | Create value objects |
| Long parameter list | Parameter object |
| Shotgun surgery | Consolidate changes |

---

## Best Practices

1. **Test First**: Never refactor without tests
2. **Small Steps**: One change at a time
3. **Commit Often**: Easy to revert if needed
4. **No Behavior Change**: Unless explicitly intended
5. **Verify Continuously**: Run tests after each change
6. **Document Breaking Changes**: Help consumers migrate
7. **Review Carefully**: Refactoring PRs need thorough review

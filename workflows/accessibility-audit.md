---
description: Conduct an accessibility audit following WCAG 2.1 AA guidelines
---

# Accessibility Audit Workflow

This workflow guides you through conducting a comprehensive accessibility audit following WCAG 2.1 AA guidelines to ensure the application is usable by people with disabilities.

## Prerequisites

- Feature or page to audit
- Access to the application
- Screen reader (NVDA, VoiceOver, or JAWS)
- Browser DevTools

---

## Step 1: Automated Testing

### 1.1 Run Axe DevTools

```typescript
// In Playwright tests
import AxeBuilder from '@axe-core/playwright';

test('page should have no accessibility violations', async ({ page }) => {
  await page.goto('/page-to-test');
  
  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  
  expect(accessibilityScanResults.violations).toEqual([]);
});
```

### 1.2 Run Lighthouse Audit

```bash
# Run Lighthouse accessibility audit
npx lighthouse https://localhost:3000 --only-categories=accessibility --output=html --output-path=./a11y-report.html
```

### 1.3 ESLint A11y Plugin

// turbo
```bash
npm run lint
```

Ensure `eslint-plugin-jsx-a11y` is configured:

```json
{
  "extends": ["plugin:jsx-a11y/recommended"]
}
```

---

## Step 2: Keyboard Navigation

### 2.1 Tab Order Test

Navigate through the page using only keyboard:

| Key | Action |
|-----|--------|
| Tab | Move to next focusable element |
| Shift+Tab | Move to previous element |
| Enter | Activate buttons/links |
| Space | Toggle checkboxes, activate buttons |
| Arrow keys | Navigate within components |
| Escape | Close modals/dropdowns |

**Checklist:**
- [ ] All interactive elements are focusable
- [ ] Focus order is logical (left-to-right, top-to-bottom)
- [ ] No keyboard traps
- [ ] Skip links available for main content
- [ ] Focus visible at all times

### 2.2 Focus Indicators

```css
/* Ensure visible focus indicators */
:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}

/* Never remove focus outlines without replacement */
/* ❌ Bad */
:focus {
  outline: none;
}

/* ✅ Good */
:focus:not(:focus-visible) {
  outline: none;
}
:focus-visible {
  outline: 2px solid var(--focus-color);
}
```

### 2.3 Focus Management

```typescript
// Proper focus management in modals
useEffect(() => {
  if (isOpen) {
    // Save previous focus
    previousFocusRef.current = document.activeElement as HTMLElement;
    // Focus first element in modal
    firstFocusableRef.current?.focus();
  } else {
    // Restore focus on close
    previousFocusRef.current?.focus();
  }
}, [isOpen]);
```

---

## Step 3: Screen Reader Testing

### 3.1 Test with Screen Readers

| Platform | Screen Reader | Browser |
|----------|---------------|---------|
| Windows | NVDA (free) | Firefox/Chrome |
| Windows | JAWS | Chrome |
| macOS | VoiceOver | Safari |
| iOS | VoiceOver | Safari |
| Android | TalkBack | Chrome |

### 3.2 Screen Reader Checklist

- [ ] Page title is descriptive
- [ ] Headings are hierarchical (h1 → h2 → h3)
- [ ] Images have alt text
- [ ] Form inputs have labels
- [ ] Buttons have accessible names
- [ ] Links describe destination
- [ ] Tables have headers
- [ ] Dynamic content announced

### 3.3 ARIA Implementation

```tsx
// Proper ARIA usage
<button
  aria-label="Close dialog"
  aria-pressed={isPressed}
  aria-expanded={isExpanded}
  aria-controls="menu-id"
>
  <XIcon aria-hidden="true" />
</button>

// Live regions for dynamic content
<div
  role="status"
  aria-live="polite"
  aria-atomic="true"
>
  {statusMessage}
</div>

// Accessible form errors
<input
  aria-invalid={hasError}
  aria-describedby={hasError ? 'error-message' : undefined}
/>
{hasError && (
  <span id="error-message" role="alert">
    {errorMessage}
  </span>
)}
```

---

## Step 4: Visual Design

### 4.1 Color Contrast

Minimum contrast ratios (WCAG AA):
- **Normal text**: 4.5:1
- **Large text** (18pt+ or 14pt bold): 3:1
- **UI components**: 3:1

```bash
# Check contrast with browser DevTools
# Chrome: DevTools → Elements → Styles → Color picker shows contrast ratio
```

### 4.2 Color Independence

- [ ] Information not conveyed by color alone
- [ ] Error states have icons/text, not just red color
- [ ] Links distinguishable without color (underline)
- [ ] Charts/graphs have patterns or labels

```tsx
// ✅ Good: Error with icon and text
<div className="text-destructive flex items-center gap-2">
  <AlertCircle className="h-4 w-4" />
  <span>Error: Invalid email format</span>
</div>

// ❌ Bad: Only color indicates error
<input className="border-red-500" />
```

### 4.3 Text Sizing

- [ ] Text resizable up to 200% without loss of content
- [ ] No horizontal scrolling at 320px width
- [ ] Line height at least 1.5 for body text
- [ ] Paragraph spacing at least 2x font size

```css
/* Use relative units */
font-size: 1rem;      /* ✅ Good */
font-size: 16px;      /* ⚠️ Acceptable */
line-height: 1.5;     /* ✅ Good */
```

---

## Step 5: Forms & Inputs

### 5.1 Form Labels

```tsx
// ✅ Good: Explicit label association
<label htmlFor="email">Email Address</label>
<input id="email" type="email" />

// ✅ Good: Using FormField component
<FormField
  control={form.control}
  name="email"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Email Address</FormLabel>
      <FormControl>
        <Input {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>

// ❌ Bad: No label
<input type="email" placeholder="Email" />
```

### 5.2 Error Handling

```tsx
// Accessible error messages
<FormField
  control={form.control}
  name="email"
  render={({ field, fieldState }) => (
    <FormItem>
      <FormLabel>Email</FormLabel>
      <FormControl>
        <Input
          {...field}
          aria-invalid={!!fieldState.error}
          aria-describedby={fieldState.error ? 'email-error' : undefined}
        />
      </FormControl>
      {fieldState.error && (
        <FormMessage id="email-error" role="alert">
          {fieldState.error.message}
        </FormMessage>
      )}
    </FormItem>
  )}
/>
```

### 5.3 Form Instructions

```tsx
// Provide clear instructions
<FormDescription>
  Password must be at least 8 characters with one number and one special character.
</FormDescription>

// Required field indication
<FormLabel>
  Email <span aria-hidden="true">*</span>
  <span className="sr-only">(required)</span>
</FormLabel>
```

---

## Step 6: Images & Media

### 6.1 Alternative Text

```tsx
// Informative images
<img src="chart.png" alt="Sales increased 25% from Q1 to Q2 2024" />

// Decorative images
<img src="decoration.png" alt="" aria-hidden="true" />

// Complex images
<figure>
  <img src="complex-chart.png" alt="Quarterly sales comparison" />
  <figcaption>
    Detailed description of the chart data...
  </figcaption>
</figure>
```

### 6.2 Video & Audio

```tsx
// Video with captions
<video controls>
  <source src="video.mp4" type="video/mp4" />
  <track kind="captions" src="captions.vtt" srclang="en" label="English" />
</video>

// Audio with transcript
<audio controls>
  <source src="podcast.mp3" type="audio/mpeg" />
</audio>
<a href="transcript.txt">Read transcript</a>
```

---

## Step 7: Dynamic Content

### 7.1 Loading States

```tsx
// Announce loading state
<div aria-busy={isLoading} aria-live="polite">
  {isLoading ? (
    <span role="status">Loading...</span>
  ) : (
    <ContentComponent />
  )}
</div>
```

### 7.2 Notifications

```tsx
// Toast notifications
<div
  role="status"
  aria-live="polite"
  aria-atomic="true"
  className="sr-only"
>
  {notification}
</div>

// Error alerts
<div role="alert" aria-live="assertive">
  {errorMessage}
</div>
```

### 7.3 Single Page App Navigation

```tsx
// Announce page changes
useEffect(() => {
  // Focus main content on navigation
  mainContentRef.current?.focus();
  
  // Update document title
  document.title = `${pageTitle} | App Name`;
}, [pathname]);
```

---

## Step 8: Document Findings

### 8.1 Issue Template

```markdown
## Accessibility Issue: <Title>

**WCAG Criterion**: <number and name>
**Level**: A / AA / AAA
**Impact**: Critical / Serious / Moderate / Minor
**Location**: <page/component>

### Description
<What is the issue?>

### User Impact
<How does this affect users?>

### Steps to Reproduce
1. <Step 1>
2. <Step 2>

### Recommendation
<How to fix?>

### Code Example
```tsx
// Before
<problematic code>

// After
<fixed code>
```
```

### 8.2 Create Issue

// turbo
```bash
gh issue create \
  --title "[A11y] <issue-title>" \
  --body "## Accessibility Issue

**WCAG**: <criterion>
**Level**: <A/AA/AAA>
**Impact**: <level>
**Location**: \`<component>\`

### Description
<description>

### User Impact
<impact>

### Recommendation
<fix>

### Checklist
- [ ] Fix implemented
- [ ] Tested with screen reader
- [ ] Keyboard navigation verified
- [ ] Automated tests pass" \
  --label "accessibility,a11y"
```

---

## Step 9: Accessibility Audit Report

```markdown
# Accessibility Audit Report

**Application**: <name>
**Audit Date**: <date>
**Auditor**: <name>
**Standard**: WCAG 2.1 AA

## Executive Summary
<Brief overview of findings>

## Scope
- Pages audited: <list>
- Tools used: <list>
- Assistive technologies tested: <list>

## Findings Summary

| Impact | Count |
|--------|-------|
| Critical | <n> |
| Serious | <n> |
| Moderate | <n> |
| Minor | <n> |

## Detailed Findings

### Issue 1: <Title>
<details>

### Issue 2: <Title>
<details>

## Recommendations

### Immediate (Critical/Serious)
1. <recommendation>
2. <recommendation>

### Short-term (Moderate)
1. <recommendation>
2. <recommendation>

### Long-term (Minor/Enhancements)
1. <recommendation>
2. <recommendation>

## Compliance Status

| Principle | Status |
|-----------|--------|
| Perceivable | ✅ / ⚠️ / ❌ |
| Operable | ✅ / ⚠️ / ❌ |
| Understandable | ✅ / ⚠️ / ❌ |
| Robust | ✅ / ⚠️ / ❌ |

## Conclusion
<summary and next steps>
```

---

## Quick Reference

```bash
# Run automated a11y tests
npx playwright test --grep "accessibility"

# Run Lighthouse
npx lighthouse https://localhost:3000 --only-categories=accessibility

# Check for a11y lint issues
npm run lint -- --ext .tsx
```

---

## WCAG 2.1 AA Checklist

```markdown
## Perceivable
- [ ] 1.1.1 Non-text content has alt text
- [ ] 1.2.1 Audio/video has alternatives
- [ ] 1.3.1 Info and relationships conveyed
- [ ] 1.3.2 Meaningful sequence
- [ ] 1.3.3 Sensory characteristics
- [ ] 1.4.1 Color not sole means of info
- [ ] 1.4.2 Audio control
- [ ] 1.4.3 Contrast minimum (4.5:1)
- [ ] 1.4.4 Resize text (200%)
- [ ] 1.4.5 Images of text avoided
- [ ] 1.4.10 Reflow (320px width)
- [ ] 1.4.11 Non-text contrast (3:1)
- [ ] 1.4.12 Text spacing adjustable
- [ ] 1.4.13 Content on hover/focus

## Operable
- [ ] 2.1.1 Keyboard accessible
- [ ] 2.1.2 No keyboard trap
- [ ] 2.1.4 Character key shortcuts
- [ ] 2.2.1 Timing adjustable
- [ ] 2.2.2 Pause, stop, hide
- [ ] 2.3.1 No flashing content
- [ ] 2.4.1 Bypass blocks (skip links)
- [ ] 2.4.2 Page titled
- [ ] 2.4.3 Focus order
- [ ] 2.4.4 Link purpose clear
- [ ] 2.4.5 Multiple ways to find pages
- [ ] 2.4.6 Headings and labels
- [ ] 2.4.7 Focus visible
- [ ] 2.5.1 Pointer gestures
- [ ] 2.5.2 Pointer cancellation
- [ ] 2.5.3 Label in name
- [ ] 2.5.4 Motion actuation

## Understandable
- [ ] 3.1.1 Language of page
- [ ] 3.1.2 Language of parts
- [ ] 3.2.1 On focus
- [ ] 3.2.2 On input
- [ ] 3.2.3 Consistent navigation
- [ ] 3.2.4 Consistent identification
- [ ] 3.3.1 Error identification
- [ ] 3.3.2 Labels or instructions
- [ ] 3.3.3 Error suggestion
- [ ] 3.3.4 Error prevention

## Robust
- [ ] 4.1.1 Parsing (valid HTML)
- [ ] 4.1.2 Name, role, value
- [ ] 4.1.3 Status messages
```

---

## Best Practices

1. **Test Early**: Include a11y in development, not just QA
2. **Use Semantic HTML**: Prefer native elements over ARIA
3. **Test with Real Users**: Include people with disabilities in testing
4. **Automate What You Can**: But don't rely solely on automation
5. **Document Patterns**: Create accessible component library
6. **Train the Team**: Everyone should understand a11y basics
7. **Iterate**: Accessibility is ongoing, not one-time

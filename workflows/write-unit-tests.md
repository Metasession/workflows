# Write Unit Tests for Branch Changes Workflow

This workflow guides you through writing comprehensive unit tests for all changes in the current feature branch, following the project's testing standards and ISO 27001 compliance requirements.

## Prerequisites

- Active feature branch with changes
- Access to the test plan: `docs/UNIT_TEST_PLAN.md`
- Jest testing framework configured

---

## Step 1: Identify Changed Files

Get the list of files changed in the current branch compared to develop:

// turbo
```bash
git diff --name-only develop...HEAD
```

Categorize the changed files into:
- **Services** (`lib/services/*.ts`) → 100% coverage required
- **API Routes** (`app/api/**/*.ts`) → 100% coverage required
- **Components** (`components/**/*.tsx`) → 80-90% coverage required
- **Utilities** (`lib/utils/*.ts`, `utils/*.ts`) → 100% coverage required
- **Schemas** (`lib/schemas/*.ts`) → 100% coverage required
- **Hooks** (`hooks/*.ts`, `lib/hooks/*.ts`) → 95% coverage required
- **Actions** (`actions/*.ts`) → 100% coverage required

---

## Step 2: Determine Test File Locations

Follow the project's test file organization:

```
tests/
├── __tests__/
│   ├── lib/
│   │   ├── services/     # Service tests
│   │   ├── schemas/      # Schema tests
│   │   └── utils/        # Utility tests
│   ├── utils/            # Root utils tests
│   ├── components/       # Component tests
│   ├── hooks/            # Hook tests
│   └── api/              # API route tests
├── services/             # Alternative service test location
└── integration/          # Integration tests
```

**Naming Convention**: `[filename].test.ts` or `[filename].test.tsx`

---

## Step 3: Analyze Each Changed File

For each changed file, determine:

1. **What functions/methods are exported?**
2. **What are the input parameters and return types?**
3. **What are the edge cases and error conditions?**
4. **What external dependencies need mocking?**
5. **What security considerations apply?**

---

## Step 4: Write Tests Following Standards

### 4.1 Service Tests (100% Coverage)

```typescript
// tests/__tests__/lib/services/[serviceName].test.ts
import { ServiceName } from '@/lib/services/serviceName';

// Mock dependencies
jest.mock('@/utils/supabase/admin', () => ({
  createAdminClient: jest.fn(() => ({
    from: jest.fn().mockReturnThis(),
    select: jest.fn().mockReturnThis(),
    insert: jest.fn().mockReturnThis(),
    update: jest.fn().mockReturnThis(),
    eq: jest.fn().mockReturnThis(),
    single: jest.fn(),
    rpc: jest.fn(),
  })),
}));

describe('ServiceName', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('methodName', () => {
    it('should handle successful case', async () => {
      // Arrange
      const input = { /* test data */ };
      const expectedOutput = { /* expected result */ };
      
      // Act
      const result = await ServiceName.methodName(input);
      
      // Assert
      expect(result).toEqual(expectedOutput);
    });

    it('should handle error case', async () => {
      // Test error handling
    });

    it('should validate input parameters', async () => {
      // Test validation
    });
  });
});
```

### 4.2 API Route Tests (100% Coverage)

```typescript
// tests/__tests__/api/[route]/route.test.ts
import { NextRequest } from 'next/server';
import { GET, POST, PUT, DELETE } from '@/app/api/[route]/route';

// Mock authentication
jest.mock('@/utils/supabase/server', () => ({
  createClient: jest.fn(() => ({
    auth: {
      getUser: jest.fn().mockResolvedValue({
        data: { user: { id: 'test-user-id', email: 'test@example.com' } },
        error: null,
      }),
    },
    from: jest.fn().mockReturnThis(),
    select: jest.fn().mockReturnThis(),
    eq: jest.fn().mockReturnThis(),
    single: jest.fn(),
  })),
}));

describe('API Route: /api/[route]', () => {
  describe('GET', () => {
    it('returns 200 with valid data for authenticated user', async () => {
      const request = new NextRequest('http://localhost/api/route');
      const response = await GET(request);
      expect(response.status).toBe(200);
    });

    it('returns 401 for unauthenticated request', async () => {
      // Mock unauthenticated state
    });

    it('returns 403 for unauthorized access', async () => {
      // Test authorization
    });
  });

  describe('POST', () => {
    it('creates resource with valid data', async () => {
      // Test creation
    });

    it('returns 400 for invalid data', async () => {
      // Test validation
    });
  });
});
```

### 4.3 Component Tests (80-90% Coverage)

```typescript
// tests/__tests__/components/[ComponentName].test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ComponentName } from '@/components/ComponentName';

// Mock hooks and context
jest.mock('@/hooks/usePermission', () => ({
  usePermission: () => ({ hasPermission: true, loading: false }),
}));

describe('ComponentName', () => {
  it('renders correctly with default props', () => {
    render(<ComponentName />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('handles user interaction', async () => {
    const user = userEvent.setup();
    const onClickMock = jest.fn();
    
    render(<ComponentName onClick={onClickMock} />);
    await user.click(screen.getByRole('button'));
    
    expect(onClickMock).toHaveBeenCalledTimes(1);
  });

  it('displays loading state', () => {
    render(<ComponentName loading={true} />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('handles error state', () => {
    render(<ComponentName error="Something went wrong" />);
    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
  });
});
```

### 4.4 Utility Function Tests (100% Coverage)

```typescript
// tests/__tests__/lib/utils/[utilName].test.ts
import { utilFunction } from '@/lib/utils/utilName';

describe('utilFunction', () => {
  it('handles valid input', () => {
    expect(utilFunction('valid')).toBe('expected');
  });

  it('handles edge cases', () => {
    expect(utilFunction('')).toBe('');
    expect(utilFunction(null)).toBeNull();
    expect(utilFunction(undefined)).toBeUndefined();
  });

  it('throws on invalid input', () => {
    expect(() => utilFunction('invalid')).toThrow();
  });
});
```

### 4.5 Schema Validation Tests (100% Coverage)

```typescript
// tests/__tests__/lib/schemas/[schemaName].test.ts
import { schemaName } from '@/lib/schemas/schemaName';

describe('schemaName', () => {
  it('validates correct data', () => {
    const validData = { /* valid data */ };
    const result = schemaName.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects missing required fields', () => {
    const invalidData = {};
    const result = schemaName.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('rejects invalid data types', () => {
    const invalidData = { field: 123 }; // should be string
    const result = schemaName.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
```

---

## Step 5: Security Test Requirements

For security-sensitive code (auth, data access, user input), include:

```typescript
describe('Security Tests', () => {
  it('prevents unauthorized access', async () => {
    // Test without authentication
  });

  it('validates user permissions', async () => {
    // Test role-based access
  });

  it('sanitizes user input', async () => {
    // Test XSS prevention
  });

  it('logs security events', async () => {
    // Test audit logging
  });
});
```

---

## Step 6: Run Tests and Verify Coverage

// turbo
```bash
npm run test -- --coverage --collectCoverageFrom="<changed-files-pattern>"
```

Or run specific test file:

// turbo
```bash
npm run test -- tests/__tests__/lib/services/[serviceName].test.ts
```

---

## Step 7: Coverage Requirements Checklist

Before completing, verify:

- [ ] **Services**: 100% statement, branch, function coverage
- [ ] **API Routes**: 100% coverage, all HTTP methods tested
- [ ] **Components**: 80%+ coverage, user interactions tested
- [ ] **Utilities**: 100% coverage, edge cases covered
- [ ] **Schemas**: 100% coverage, all validation rules tested
- [ ] **Security**: Auth, authorization, input validation tested
- [ ] **Error Handling**: All error paths tested
- [ ] **Mocks**: External dependencies properly mocked

---

## Step 8: Test Quality Standards

Ensure tests follow these quality standards:

1. **Descriptive Names**: Test names clearly describe what is being tested
2. **AAA Pattern**: Arrange, Act, Assert structure
3. **Single Responsibility**: Each test tests one thing
4. **No Test Interdependence**: Tests can run in any order
5. **Meaningful Assertions**: Assert on behavior, not implementation
6. **Clean Mocks**: Reset mocks between tests
7. **No Hardcoded Values**: Use test data factories when possible

---

## Step 9: Common Mocks Reference

### Supabase Client Mock
```typescript
jest.mock('@/utils/supabase/server', () => ({
  createClient: jest.fn(() => mockSupabaseClient),
}));

const mockSupabaseClient = {
  auth: {
    getUser: jest.fn(),
    getSession: jest.fn(),
  },
  from: jest.fn(() => ({
    select: jest.fn().mockReturnThis(),
    insert: jest.fn().mockReturnThis(),
    update: jest.fn().mockReturnThis(),
    delete: jest.fn().mockReturnThis(),
    eq: jest.fn().mockReturnThis(),
    single: jest.fn(),
    maybeSingle: jest.fn(),
  })),
  rpc: jest.fn(),
};
```

### Admin Client Mock
```typescript
jest.mock('@/utils/supabase/admin', () => ({
  createAdminClient: jest.fn(() => mockAdminClient),
}));
```

### Next.js Request/Response Mock
```typescript
const createMockRequest = (options: {
  method?: string;
  body?: any;
  headers?: Record<string, string>;
}) => {
  return new NextRequest('http://localhost/api/test', {
    method: options.method || 'GET',
    body: options.body ? JSON.stringify(options.body) : undefined,
    headers: options.headers,
  });
};
```

---

## Step 10: Commit Test Files

After tests pass:

// turbo
```bash
git add tests/
```

Commit with conventional message:
```bash
git commit -m "test(<scope>): add unit tests for <feature>

- Add tests for <service/component/utility>
- Cover success, error, and edge cases
- Achieve <X>% coverage

Related to #<issue-number>"
```

---

## Quick Reference: Coverage Targets by File Type

| File Type | Location | Coverage Target |
|-----------|----------|-----------------|
| Services | `lib/services/*.ts` | 100% |
| API Routes | `app/api/**/*.ts` | 100% |
| Server Actions | `actions/*.ts` | 100% |
| Utilities | `lib/utils/*.ts`, `utils/*.ts` | 100% |
| Schemas | `lib/schemas/*.ts` | 100% |
| Hooks | `hooks/*.ts` | 95% |
| Components | `components/**/*.tsx` | 80-90% |
| Middleware | `middleware.ts` | 100% |

---

## Troubleshooting

### Tests Not Finding Modules
- Check `moduleNameMapper` in `jest.config.ts`
- Ensure path aliases match `tsconfig.json`

### Mock Not Working
- Verify mock is defined before import
- Use `jest.mock()` at top of file
- Check mock path matches actual import

### Async Tests Timing Out
- Increase timeout: `jest.setTimeout(10000)`
- Ensure all promises are awaited
- Check for unresolved promises in mocks

### Coverage Not Accurate
- Run with `--forceExit` flag
- Clear Jest cache: `npx jest --clearCache`
- Check `collectCoverageFrom` patterns

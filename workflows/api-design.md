---
description: Design and document a RESTful API endpoint following best practices and compliance requirements
---

# API Design Workflow

This workflow guides you through designing, documenting, and implementing a RESTful API endpoint following best practices, security standards, and compliance requirements.

## Prerequisites

- Clear understanding of the API requirements
- Access to the codebase
- Understanding of existing API patterns in the project

---

## Step 1: Define API Requirements

Gather the following information:

1. **Resource Name**: What entity does this API manage?
2. **Operations**: CRUD operations needed (Create, Read, Update, Delete)
3. **Consumers**: Who/what will call this API?
4. **Data Flow**: Input → Processing → Output
5. **Authorization**: Who can access this endpoint?

---

## Step 2: Review Existing Patterns

// turbo
```bash
# Find existing API routes
find app/api -name "route.ts" -type f | head -20
```

// turbo
```bash
# Check existing API patterns
cat app/api/*/route.ts | head -100
```

---

## Step 3: Design the Endpoint

### 3.1 URL Structure

Follow RESTful conventions:

| Operation | Method | URL Pattern | Example |
|-----------|--------|-------------|---------|
| List | GET | `/api/<resources>` | `/api/jobs` |
| Get One | GET | `/api/<resources>/:id` | `/api/jobs/123` |
| Create | POST | `/api/<resources>` | `/api/jobs` |
| Update | PUT/PATCH | `/api/<resources>/:id` | `/api/jobs/123` |
| Delete | DELETE | `/api/<resources>/:id` | `/api/jobs/123` |
| Action | POST | `/api/<resources>/:id/<action>` | `/api/jobs/123/publish` |

### 3.2 Request/Response Design

```typescript
// Request Schema (Zod)
import { z } from 'zod';

export const createResourceSchema = z.object({
  name: z.string().min(1).max(255),
  description: z.string().optional(),
  // Add fields with validation
});

export const updateResourceSchema = createResourceSchema.partial();

export type CreateResourceInput = z.infer<typeof createResourceSchema>;
export type UpdateResourceInput = z.infer<typeof updateResourceSchema>;
```

### 3.3 Response Format

```typescript
// Success Response
{
  "success": true,
  "data": { /* resource data */ },
  "meta": {
    "timestamp": "2024-01-15T10:30:00Z",
    "requestId": "req_abc123"
  }
}

// Error Response
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      { "field": "email", "message": "Invalid email format" }
    ]
  },
  "meta": {
    "timestamp": "2024-01-15T10:30:00Z",
    "requestId": "req_abc123"
  }
}

// List Response
{
  "success": true,
  "data": [ /* array of resources */ ],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "totalItems": 100,
    "totalPages": 5
  },
  "meta": {
    "timestamp": "2024-01-15T10:30:00Z"
  }
}
```

---

## Step 4: Security Design

### 4.1 Authentication

```typescript
// Verify authentication
const supabase = await createClient();
const { data: { user }, error } = await supabase.auth.getUser();

if (!user) {
  return NextResponse.json(
    { success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required' } },
    { status: 401 }
  );
}
```

### 4.2 Authorization (RBAC)

```typescript
import { PermissionService } from '@/lib/services/permissionService';

// Check permission
const hasPermission = await PermissionService.hasPermission(user.id, 'jobs.create');
if (!hasPermission) {
  return NextResponse.json(
    { success: false, error: { code: 'FORBIDDEN', message: 'Insufficient permissions' } },
    { status: 403 }
  );
}
```

### 4.3 Input Validation

```typescript
// Validate request body
const body = await request.json();
const validation = createResourceSchema.safeParse(body);

if (!validation.success) {
  return NextResponse.json(
    {
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Invalid input data',
        details: validation.error.errors.map(e => ({
          field: e.path.join('.'),
          message: e.message
        }))
      }
    },
    { status: 400 }
  );
}
```

### 4.4 Rate Limiting

```typescript
// Add rate limiting headers
const headers = new Headers();
headers.set('X-RateLimit-Limit', '100');
headers.set('X-RateLimit-Remaining', '99');
headers.set('X-RateLimit-Reset', '1705312200');
```

---

## Step 5: Compliance Requirements

### 5.1 Audit Logging

```typescript
import { AuditLogService } from '@/lib/services/auditLogService';

// Log the action
await AuditLogService.log({
  userId: user.id,
  action: 'CREATE',
  resourceType: 'job',
  resourceId: newJob.id,
  details: { title: newJob.title },
  ipAddress: request.headers.get('x-forwarded-for') || 'unknown'
});
```

### 5.2 GDPR/NDPA Considerations

- [ ] Personal data handling documented
- [ ] Consent verification (if applicable)
- [ ] Data minimization (only return necessary fields)
- [ ] Right to access (GET endpoints for user data)
- [ ] Right to delete (DELETE endpoints for user data)

### 5.3 Data Retention

```typescript
// Set data retention date if applicable
const retentionDate = new Date();
retentionDate.setFullYear(retentionDate.getFullYear() + 2); // 2 year retention
```

---

## Step 6: Create API Route

### 6.1 File Structure

```
app/api/<resource>/
├── route.ts           # GET (list), POST (create)
├── [id]/
│   └── route.ts       # GET (one), PUT/PATCH (update), DELETE
└── [id]/<action>/
    └── route.ts       # POST (custom action)
```

### 6.2 Implementation Template

```typescript
// app/api/<resource>/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createResourceSchema } from '@/lib/schemas/<resource>.schema';
import { PermissionService } from '@/lib/services/permissionService';
import { AuditLogService } from '@/lib/services/auditLogService';

// GET /api/<resource> - List resources
export async function GET(request: NextRequest) {
  try {
    // 1. Authentication
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required' } },
        { status: 401 }
      );
    }

    // 2. Authorization
    const hasPermission = await PermissionService.hasPermission(user.id, '<resource>.view');
    if (!hasPermission) {
      return NextResponse.json(
        { success: false, error: { code: 'FORBIDDEN', message: 'Insufficient permissions' } },
        { status: 403 }
      );
    }

    // 3. Parse query parameters
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = parseInt(searchParams.get('pageSize') || '20');
    const search = searchParams.get('search') || '';

    // 4. Fetch data
    let query = supabase
      .from('<table>')
      .select('*', { count: 'exact' })
      .range((page - 1) * pageSize, page * pageSize - 1)
      .order('created_at', { ascending: false });

    if (search) {
      query = query.ilike('name', `%${search}%`);
    }

    const { data, error, count } = await query;

    if (error) throw error;

    // 5. Audit log
    await AuditLogService.log({
      userId: user.id,
      action: 'VIEW',
      resourceType: '<resource>',
      details: { page, pageSize, search }
    });

    // 6. Return response
    return NextResponse.json({
      success: true,
      data,
      pagination: {
        page,
        pageSize,
        totalItems: count || 0,
        totalPages: Math.ceil((count || 0) / pageSize)
      }
    });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'An error occurred' } },
      { status: 500 }
    );
  }
}

// POST /api/<resource> - Create resource
export async function POST(request: NextRequest) {
  try {
    // 1. Authentication
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required' } },
        { status: 401 }
      );
    }

    // 2. Authorization
    const hasPermission = await PermissionService.hasPermission(user.id, '<resource>.create');
    if (!hasPermission) {
      return NextResponse.json(
        { success: false, error: { code: 'FORBIDDEN', message: 'Insufficient permissions' } },
        { status: 403 }
      );
    }

    // 3. Validate input
    const body = await request.json();
    const validation = createResourceSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid input data',
            details: validation.error.errors
          }
        },
        { status: 400 }
      );
    }

    // 4. Create resource
    const { data, error } = await supabase
      .from('<table>')
      .insert({
        ...validation.data,
        created_by: user.id
      })
      .select()
      .single();

    if (error) throw error;

    // 5. Audit log
    await AuditLogService.log({
      userId: user.id,
      action: 'CREATE',
      resourceType: '<resource>',
      resourceId: data.id,
      details: validation.data
    });

    // 6. Return response
    return NextResponse.json({ success: true, data }, { status: 201 });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'An error occurred' } },
      { status: 500 }
    );
  }
}
```

---

## Step 7: Document the API

Create OpenAPI/Swagger documentation:

```yaml
# docs/api/<resource>.yaml
openapi: 3.0.0
info:
  title: <Resource> API
  version: 1.0.0

paths:
  /api/<resource>:
    get:
      summary: List <resources>
      tags: [<Resource>]
      security:
        - bearerAuth: []
      parameters:
        - name: page
          in: query
          schema:
            type: integer
            default: 1
        - name: pageSize
          in: query
          schema:
            type: integer
            default: 20
      responses:
        '200':
          description: Success
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ListResponse'
        '401':
          $ref: '#/components/responses/Unauthorized'
        '403':
          $ref: '#/components/responses/Forbidden'

    post:
      summary: Create <resource>
      tags: [<Resource>]
      security:
        - bearerAuth: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/CreateInput'
      responses:
        '201':
          description: Created
        '400':
          $ref: '#/components/responses/ValidationError'
        '401':
          $ref: '#/components/responses/Unauthorized'
```

---

## Step 8: Write Tests

```typescript
// tests/__tests__/api/<resource>/route.test.ts
import { NextRequest } from 'next/server';
import { GET, POST } from '@/app/api/<resource>/route';

describe('API: /api/<resource>', () => {
  describe('GET', () => {
    it('returns 401 for unauthenticated request', async () => {
      const request = new NextRequest('http://localhost/api/<resource>');
      const response = await GET(request);
      expect(response.status).toBe(401);
    });

    it('returns 403 for unauthorized user', async () => {
      // Mock authenticated but unauthorized user
      const request = new NextRequest('http://localhost/api/<resource>');
      const response = await GET(request);
      expect(response.status).toBe(403);
    });

    it('returns paginated list for authorized user', async () => {
      // Mock authorized user
      const request = new NextRequest('http://localhost/api/<resource>?page=1&pageSize=10');
      const response = await GET(request);
      expect(response.status).toBe(200);
      
      const data = await response.json();
      expect(data.success).toBe(true);
      expect(data.pagination).toBeDefined();
    });
  });

  describe('POST', () => {
    it('returns 400 for invalid input', async () => {
      const request = new NextRequest('http://localhost/api/<resource>', {
        method: 'POST',
        body: JSON.stringify({ invalid: 'data' })
      });
      const response = await POST(request);
      expect(response.status).toBe(400);
    });

    it('creates resource with valid input', async () => {
      const request = new NextRequest('http://localhost/api/<resource>', {
        method: 'POST',
        body: JSON.stringify({ name: 'Test Resource' })
      });
      const response = await POST(request);
      expect(response.status).toBe(201);
    });
  });
});
```

---

## Step 9: API Design Checklist

Before implementation:

### Design
- [ ] RESTful URL structure
- [ ] Consistent response format
- [ ] Proper HTTP methods
- [ ] Pagination for lists
- [ ] Filtering and sorting

### Security
- [ ] Authentication required
- [ ] Authorization (RBAC) implemented
- [ ] Input validation with Zod
- [ ] Rate limiting considered
- [ ] CORS configured

### Compliance
- [ ] Audit logging implemented
- [ ] GDPR/NDPA requirements met
- [ ] Data minimization applied
- [ ] Error messages don't leak sensitive info

### Quality
- [ ] Unit tests written
- [ ] API documentation created
- [ ] Error handling comprehensive
- [ ] Logging for debugging

---

## Quick Reference

```bash
# Create API route structure
mkdir -p app/api/<resource>/[id]
touch app/api/<resource>/route.ts
touch app/api/<resource>/[id]/route.ts

# Create schema
touch lib/schemas/<resource>.schema.ts

# Create tests
mkdir -p tests/__tests__/api/<resource>
touch tests/__tests__/api/<resource>/route.test.ts

# Run tests
npm run test -- tests/__tests__/api/<resource>
```

---

## HTTP Status Codes Reference

| Code | Meaning | When to Use |
|------|---------|-------------|
| 200 | OK | Successful GET, PUT, PATCH |
| 201 | Created | Successful POST |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Validation error |
| 401 | Unauthorized | Missing/invalid auth |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Duplicate resource |
| 422 | Unprocessable | Business logic error |
| 429 | Too Many Requests | Rate limited |
| 500 | Internal Error | Server error |

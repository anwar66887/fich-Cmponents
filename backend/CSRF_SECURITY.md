# CSRF Protection Strategy

## Overview
CSRF (Cross-Site Request Forgery) protection is implemented using a **double-submit cookie pattern** for state-changing operations on protected, authenticated endpoints.

## When CSRF is Applied

### ✅ CSRF Required (Protected State-Changing Endpoints)

These endpoints require authenticated users and perform state changes. CSRF tokens are **mandatory**:

#### Users
- `DELETE /users/delete/user/:id` - Delete authenticated user

#### Centros (Work Centers)
- `POST /centros` - Create centro (admin only)
- `PUT /centros/:id` - Update centro (admin only)
- `DELETE /centros/:id` - Delete centro (admin only)

#### Fichajes (Check-ins/Check-outs)
- `POST /fichajes` - Create/close fichaje (user check-in/out)
- `PUT /fichajes/:id` - Update fichaje (admin only)
- `DELETE /fichajes/:id` - Delete fichaje (admin only)

---

### ❌ CSRF NOT Required (Public Endpoints)

These are public authentication endpoints with no session required. CSRF is **skipped**:

- `POST /users/login` - Public login
- `POST /users/register` - Public registration
- `POST /users/logout` - Public logout
- `POST /users/refresh` - Public token refresh

> **Rationale**: These endpoints accept credentials but don't require an active session. CSRF tokens would only complicate the flow without adding security value.

---

### 📖 CSRF NOT Required (Read-Only Endpoints)

These endpoints are authenticated but don't modify state. CSRF is **skipped**:

#### Users
- `GET /users` - List users
- `GET /users?id=...` - Get specific user

#### Centros
- `GET /centros` - List centros
- `GET /centros?id=...` - Filter by centro ID

#### Fichajes
- `GET /fichajes/historial` - User's check-in/check-out history
- `GET /fichajes/admin/historial/:userId` - Admin view user history

> **Rationale**: GET requests don't modify state, so CSRF is unnecessary.

---

## Implementation Details

### CSRF Middleware Configuration

**File**: `src/middlewares/csrf.middleware.js`

The middleware:
1. Generates tokens on all GET requests
2. Validates tokens on POST/PUT/DELETE/PATCH requests
3. Skips validation for:
   - Public auth endpoints (login, register, logout, refresh)
   - Swagger UI API docs routes (`/api-docs`)
   - Swagger requests (via referer check)

### Token Flow

**For Protected State-Changing Operations:**

```javascript
// 1. GET endpoint to fetch CSRF token
const getRes = await fetch('/users', { credentials: 'include' });
const csrfToken = getRes.headers['X-CSRF-Token'];

// 2. Use token in state-changing request
const deleteRes = await fetch('/users/delete/user/123', {
  method: 'DELETE',
  headers: { 'X-CSRF-Token': csrfToken },
  credentials: 'include'
});
```

### Frontend Implementation (React/React Native)

```javascript
// Utility to fetch CSRF token
export const getCsrfToken = async () => {
  const response = await fetch('http://localhost:3000/users', {
    credentials: 'include'
  });
  return response.headers.get('X-CSRF-Token');
};

// Protected operation with CSRF
export const deleteUser = async (userId) => {
  const csrfToken = await getCsrfToken();
  
  const response = await fetch(`http://localhost:3000/users/delete/user/${userId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': csrfToken
    },
    credentials: 'include'
  });
  
  return response.json();
};
```

---

## Security Considerations

- **Token Lifetime**: 5 minutes
- **One-Time Use**: Tokens are consumed after first use
- **IP Validation**: Tokens are tied to request IP (basic validation)
- **HttpOnly Cookies**: Session tokens are not accessible from JavaScript
- **SameSite=Strict**: Cookies only sent to same origin
- **Secure Flag**: Cookies encrypted in production

---

## Swagger UI Testing

In development, Swagger UI can test endpoints without CSRF tokens:

1. **Public endpoints** (login, register) - Always work without tokens
2. **Protected endpoints** - Swagger bypasses CSRF validation when accessed from `/api-docs`

This allows quick API testing during development while maintaining full security in production.

---

## Disabling CSRF in Tests

For integration tests, public auth endpoints don't require CSRF:

```javascript
// ✅ This works - no CSRF token needed
const loginRes = await request(app)
  .post('/users/login')
  .send({ email: 'user@test.com', password: 'Password123.' });

// For protected operations, fetch CSRF token first
const getRes = await request(app).get('/users');
const csrfToken = getRes.get('X-CSRF-Token');

const deleteRes = await request(app)
  .delete('/users/delete/user/123')
  .set('X-CSRF-Token', csrfToken)
  .set('Cookie', loginRes.get('Set-Cookie'));
```

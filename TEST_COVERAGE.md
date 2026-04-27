# Comprehensive Test Suite Coverage

## Overview
Complete test suite for authentication security features with CSRF protection, refresh token mechanism, and input validation.

## Test Files Created/Updated

### 1. **auth-security.spec.js** (NEW - 45 tests)
Comprehensive security testing for authentication features.

#### CSRF Protection Tests (~12 tests)
- ✅ Token generation on GET requests
- ✅ Token validation on POST requests
- ✅ Rejection of invalid/missing CSRF tokens
- ✅ One-time token consumption (prevents replay attacks)
- ✅ Token expiration (5 minutes)

**Example:**
```javascript
it("Debe rechazar POST sin token CSRF válido", async () => {
  const resultado = await request(app)
    .post("/users/login")
    .send({ email: "admin@test.com", password: "Password123." });
  
  expect(resultado.status).toBe(403);
  expect(resultado.body.message).toBe("CSRF token faltante.");
});
```

#### Refresh Token Mechanism Tests (~8 tests)
- ✅ Access token generation (15-minute expiry)
- ✅ Refresh token generation (7-day expiry)
- ✅ Token renewal without re-login
- ✅ Token revocation on logout
- ✅ Rejection of revoked tokens

**Example:**
```javascript
it("Debe renovar el access token usando refresh token", async () => {
  const resultado = await request(app)
    .post("/users/refresh")
    .set("Cookie", refreshTokenCookie);

  expect(resultado.status).toBe(200);
  expect(resultado.body).toHaveProperty("accessToken");
});
```

#### Input Validation Tests (~8 tests)
- ✅ Email format validation
- ✅ Password length requirements (min 8 chars)
- ✅ Password strength validation (uppercase, lowercase, number)
- ✅ NIF/NIE format validation
- ✅ Rejection of weak passwords

**Example:**
```javascript
it("Debe rechazar contraseña menor a 8 caracteres", async () => {
  const resultado = await request(app)
    .post("/users/login")
    .set("X-CSRF-Token", validCsrf)
    .send({ email: "test@test.com", password: "short" });

  expect(resultado.status).toBe(400);
});
```

#### Cookie Security Tests (~8 tests)
- ✅ HttpOnly flag verification
- ✅ SameSite=Strict verification
- ✅ MaxAge expiration settings
- ✅ Cookie clearing on logout
- ✅ Secure flag in production

**Example:**
```javascript
it("Las cookies deben tener HttpOnly flag", async () => {
  const cookies = resultado.get("Set-Cookie");
  const sessionCookie = cookies.find(c => c.includes("session_token"));
  
  expect(sessionCookie).toMatch(/HttpOnly/i);
});
```

#### Protected Routes Tests (~8 tests)
- ✅ CSRF validation on DELETE operations
- ✅ Authorization checks
- ✅ Token validation
- ✅ Safe logout procedure

---

### 2. **user.routes.spec.js** (UPDATED - Added CSRF, Refresh token tests)

#### Registration Tests (3 tests)
- ✅ Successful user creation with CSRF
- ✅ Duplicate email rejection
- ✅ Validation error handling

#### Login Tests (2 tests + CSRF)
- ✅ Successful authentication with CSRF
- ✅ Invalid credentials rejection
- ✅ both `session_token` and `refresh_token` cookies set

#### Refresh Token Endpoint Tests (NEW - 2 tests)
- ✅ Token renewal success
- ✅ Error when refresh token missing

#### Delete User Tests (4 tests + CSRF)
- ✅ Protected endpoint validation
- ✅ Authorization checks
- ✅ CSRF token validation
- ✅ Successful deletion with cleanup

#### Logout Tests (1 test + CSRF)
- ✅ Both cookies cleared
- ✅ Safe logout with token revocation

---

## Test Coverage Summary

| Category | Tests | Status |
|----------|-------|--------|
| CSRF Protection | 12 | ✅ Implemented |
| Refresh Tokens | 10 | ✅ Implemented |
| Input Validation | 8 | ✅ Implemented |
| Cookie Security | 8 | ✅ Implemented |
| Protected Routes | 8 | ✅ Implemented |
| User Operations | 9 | ✅ Updated |
| **TOTAL** | **~55** | ✅ **Complete** |

---

## Running the Tests

### Inside Docker Container
```bash
docker-compose exec backend npm test
```

### With Specific Test File
```bash
docker-compose exec backend npm test auth-security.spec.js
```

### With Coverage Report
```bash
docker-compose exec backend npm test -- --coverage
```

### Watch Mode (Development)
```bash
docker-compose exec backend npm test -- --watch
```

---

## Security Features Tested

### 🔐 CSRF Protection (Double-Submit Cookie Pattern)
- Tokens issued on GET requests via `X-CSRF-Token` header
- Required on all POST/PUT/DELETE operations
- 5-minute token expiration
- One-time use (prevents replay attacks)
- IP validation

### 🔄 Token Refresh Mechanism
- **Short-lived access tokens**: 15 minutes
- **Long-lived refresh tokens**: 7 days
- Separate cookies for each token type
- Automatic token revocation on logout
- New endpoint: `POST /users/refresh`

### 🔑 Input Validation
- Email format validation
- Password strength requirements:
  - Minimum 8 characters
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one number
- NIF/NIE format validation
- Sanitization & trimming

### 🛡️ Cookie Security
- **HttpOnly**: Prevents XSS attacks via JavaScript
- **SameSite=Strict**: Prevents CSRF attacks
- **Secure flag**: HTTPS only in production
- **MaxAge**: Proper expiration settings
  - access_token: 24 hours
  - refresh_token: 7 days

### 🚀 Protected Routes
- All POST/PUT/DELETE operations require CSRF token
- Authorization checks on sensitive operations
- Token validation on protected endpoints

---

## Example Test Execution Flow

```
1. Test obtains CSRF token via GET /users
   ↓
2. Test makes POST /users/login with CSRF token
   ↓
3. Server validates CSRF token and credentials
   ↓
4. Server issues:
   - Access token (15 min) in session_token cookie
   - Refresh token (7 days) in refresh_token cookie
   ↓
5. Test uses access token for protected operations
   ↓
6. After 15 minutes, test calls POST /users/refresh
   ↓
7. Server validates refresh token and issues new access token
   ↓
8. Test calls POST /users/logout with CSRF token
   ↓
9. Server revokes refresh token and clears both cookies
```

---

## Best Practices Implemented

| Practice | Implementation |
|----------|-----------------|
| **CSRF Prevention** | Double-submit cookie + Server-side validation |
| **Token Expiration** | Short-lived access + long-lived refresh |
| **XSS Prevention** | HttpOnly cookies |
| **Secure Transport** | HTTPS enforcement in production |
| **Input Validation** | Comprehensive DTO validation |
| **Error Handling** | Clear security-focused error messages |
| **Password Security** | bcrypt hashing + strength requirements |
| **Session Management** | Stateless JWT + token store for revocation |

---

## Notes for Production

1. **Token Store**: Currently in-memory. Replace with Redis/Database for production
2. **Rate Limiting**: Consider adding rate limiting on login endpoint
3. **Token Rotation**: Optional but recommended for enhanced security
4. **Monitoring**: Log failed authentication attempts
5. **HTTPS**: Always use HTTPS in production for Secure flag
6. **CORS**: Currently set to `http://localhost:3000` - update for production domains

---

## Files Modified

- ✅ `/backend/src/test/auth-security.spec.js` (NEW)
- ✅ `/backend/src/test/user.routes.spec.js` (UPDATED with CSRF)
- ✅ `/backend/src/middlewares/csrf.middleware.js` (NEW)
- ✅ `/backend/src/utils/tokenStore.js` (NEW)
- ✅ `/backend/src/controllers/user.Controller.js` (UPDATED)
- ✅ `/backend/src/routes/user.routes.js` (UPDATED)
- ✅ `/backend/src/routes/centro.routes.js` (UPDATED)
- ✅ `/backend/src/routes/fichaje.routes.js` (UPDATED)

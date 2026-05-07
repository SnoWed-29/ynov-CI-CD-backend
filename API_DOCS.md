# Authentication API Documentation

## Endpoints

### 1. Register - Create a new user
**POST** `/api/auth/register`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "firstname": "John",
  "lastname": "Doe"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "user@example.com",
    "firstname": "John",
    "lastname": "Doe",
    "role": "user"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 2. Login - Authenticate user
**POST** `/api/auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "user@example.com",
    "firstname": "John",
    "lastname": "Doe",
    "role": "user"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 3. Get Current User Profile (Protected)
**GET** `/api/auth/me`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User profile retrieved",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "user@example.com",
    "firstname": "John",
    "lastname": "Doe",
    "role": "user",
    "createdAt": "2026-05-07T19:45:00.000Z",
    "updatedAt": "2026-05-07T19:45:00.000Z"
  }
}
```

## Usage Examples with cURL

### Register
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123",
    "firstname": "John",
    "lastname": "Doe"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123"
  }'
```

### Get Profile (Protected - Replace TOKEN with actual JWT)
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer TOKEN"
```

## Features

✅ **JWT Authentication**: Secure token-based authentication
✅ **Password Hashing**: Passwords hashed with bcryptjs (10 salt rounds)
✅ **Protect Middleware**: Validates JWT tokens on protected routes
✅ **Error Handling**: Comprehensive error messages
✅ **Token Expiry**: Configurable expiration time (default: 7 days)
✅ **Email Uniqueness**: Prevents duplicate email registration

## Security Headers

When making requests to protected routes, include:
```
Authorization: Bearer <jwt_token>
```

The protect middleware will:
1. Extract the token from the Authorization header
2. Verify the token signature
3. Check token expiration
4. Attach user data to the request
5. Allow access to protected resources or return 401 Unauthorized

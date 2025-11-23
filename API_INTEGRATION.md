# API Integration Setup

## Overview
The login page is now connected to the actual backend API endpoint for authentication.

## Configuration

### Environment Variables
Create a `.env.local` file in the frontend directory with:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

For production, update this to your production backend URL.

### Backend Endpoint
The login form connects to: `POST /api/auth/admin/login`

## Authentication Flow

### 1. Login Request
```typescript
POST /api/auth/admin/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "your-password"
}
```

### 2. Success Response
```json
{
  "success": true,
  "message": "Authentication successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "role": "admin",
  "user": {
    "_id": "6543210abcdef1234567890",
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "admin"
  }
}
```

### 3. Token Storage
- Access token stored in `localStorage` as `token`
- Refresh token stored in `localStorage` as `refreshToken`
- User data stored in `localStorage` as `user`
- Token also sent as HTTP-only cookie from backend

### 4. Authenticated Requests
All subsequent API requests include:
- `Authorization: Bearer <token>` header
- `credentials: 'include'` for cookies

## Files Modified

### 1. `frontend/.env.local` (Created)
Environment configuration for API URL

### 2. `frontend/lib/auth-context.tsx` (Updated)
- Removed mock user authentication
- Added real API integration
- Implemented token management
- Added proper error handling
- Supports admin, instructor, and student roles

### 3. `frontend/lib/api.ts` (Created)
Utility functions for API requests:
- `apiRequest()` - Base function with auth headers
- `api.get()` - GET requests
- `api.post()` - POST requests
- `api.put()` - PUT requests
- `api.delete()` - DELETE requests

## Usage

### Login Component
The existing `LoginForm` component automatically uses the updated auth context:

```typescript
const { login } = useAuth()

const handleSubmit = async (e: FormEvent) => {
  e.preventDefault()
  try {
    await login(email, password)
    // Redirects automatically based on role
  } catch (error) {
    setError(error.message)
  }
}
```

### Making Authenticated API Calls
```typescript
import { api } from '@/lib/api'

// GET request
const response = await api.get('/courses')
const data = await response.json()

// POST request
const response = await api.post('/courses', {
  title: 'New Course',
  description: 'Course description'
})

// PUT request
const response = await api.put('/courses/123', {
  title: 'Updated Course'
})

// DELETE request
const response = await api.delete('/courses/123')
```

## Backend Requirements

### CORS Configuration
The backend must allow requests from the frontend origin:
```javascript
const allowedOrigins = [
  'http://localhost:3000',
  'https://your-production-domain.com'
]
```

### Admin User Creation
Create an admin user in the backend database:
```javascript
POST /api/auth/admin/register
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "SecurePassword123!",
  "role": "admin"
}
```

## Testing

### 1. Start Backend Server
```bash
cd backend
npm start
# Server should run on http://localhost:5000
```

### 2. Start Frontend Server
```bash
cd frontend
npm run dev
# Server should run on http://localhost:3000
```

### 3. Test Login
1. Navigate to `http://localhost:3000/login`
2. Enter admin credentials
3. Click "Sign in"
4. Should redirect to `/admin` dashboard on success

## Error Handling

### Network Errors
- Connection refused: Backend server not running
- CORS errors: Check backend CORS configuration
- 401 Unauthorized: Invalid credentials or expired token
- 500 Server Error: Backend error (check backend logs)

### Token Expiration
- Automatic logout on 401 response
- Redirects to login page
- Clears all stored tokens and user data

## Security Features

1. **HTTP-Only Cookies**: Tokens stored in secure cookies
2. **CORS Protection**: Only allowed origins can access API
3. **Token Validation**: Backend validates JWT on each request
4. **Automatic Cleanup**: Tokens cleared on logout or error
5. **Role-Based Access**: Different redirects for admin/instructor/student

## Next Steps

1. ✅ Login API integration complete
2. 🔄 Implement refresh token rotation
3. 🔄 Add password reset functionality
4. 🔄 Implement remember me feature
5. 🔄 Add session timeout warnings

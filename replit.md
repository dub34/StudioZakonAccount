# YetiForce User Cabinet

## Project Overview
Personal user cabinet connected to YetiForce CRM system built with SolidJS, TanStack Start, and TanStack Query.

## Architecture
- **Frontend**: SolidJS with TanStack Start (SSR)
- **State Management**: TanStack Query for server state
- **Authentication**: Token-based with 2FA support
- **API Integration**: YetiForce REST API (currently mocked)
- **Styling**: CSS-in-JS with custom styles

## Features Implemented

### 1. Authentication System ✅
- Token-based login with YetiForce API integration
- 2FA support for accounts that require it
- Auth context with React-like patterns
- Protected route system
- Automatic token persistence in localStorage

### 2. Login Page ✅
- Username/password form
- 2FA code input when required
- Error handling and loading states
- Demo credentials provided for testing
- Responsive design

### 3. Dashboard ✅
- User summary with main applicant info
- Family member count and list
- Next police appointment preview
- Current application status
- Quick action buttons
- Card-based layout

### 4. Personal Data Module ✅
- Read-only display of user information
- Family members list with details
- Relationship, citizenship, passport data
- Admin-only edit notification

### 5. Contact Data Management ✅
- Editable contact information
- Primary contact (phone, email, address)
- Emergency contact information
- One-time edit policy with admin approval

### 6. Document Management ✅
- File upload for multiple document types:
  - Passport
  - Visa
  - Marriage Certificate
  - Birth Certificate
- View and download functionality
- File type and size restrictions
- Secure storage notes

### 7. Police Appointments ✅
- Table view of all appointments
- Status indicators (confirmed, rescheduled, cancelled)
- Sorted by date
- Visual distinction for upcoming appointments
- Station and member information

### 8. Application Status Tracking ✅
- Status timeline for each family member
- History of status changes
- Status-specific notifications
- Color-coded status indicators
- Action required alerts

### 9. Navigation & Routing ✅
- Tab-based navigation
- Protected routes requiring authentication
- Automatic redirect to login if not authenticated
- User info in header with logout functionality

## Technical Implementation

### API Integration
Currently using mock data with Promise-based delays to simulate API calls. All API functions are in `src/lib/api.ts` with clear TODO comments for YetiForce integration.

### Authentication Flow
1. Login with credentials
2. Handle 2FA if required
3. Store token in localStorage
4. Set user context
5. Redirect to dashboard

### Data Management
- TanStack Query for data fetching and caching
- Mock API responses with realistic data structure
- Error handling throughout the application

### Component Structure
```
src/
├── components/
│   ├── Dashboard.tsx
│   ├── PersonalData.tsx
│   ├── ContactData.tsx
│   ├── Documents.tsx
│   ├── PoliceAppointments.tsx
│   ├── ApplicationStatuses.tsx
│   └── ProtectedRoute.tsx
├── lib/
│   ├── api.ts (YetiForce API integration)
│   └── auth.tsx (Authentication context)
├── routes/
│   ├── index.tsx (Main app with tabs)
│   └── login.tsx (Login page)
├── types/
│   └── index.ts (TypeScript definitions)
└── app.tsx (Root component)
```

## Development Setup

### Dependencies
- SolidJS
- TanStack Start
- TanStack Query
- SolidJS Router

### Running the Project
```bash
npm run dev
```
Server runs on `http://localhost:5000`

### Demo Credentials
- Username: `demo`
- Password: `demo`

## Next Steps for Production

### YetiForce Integration
1. Replace mock API calls in `src/lib/api.ts`
2. Configure YetiForce REST API endpoints
3. Implement proper error handling for API failures
4. Add API key management

### Security Enhancements
1. Implement proper token refresh mechanism
2. Add CSRF protection
3. Implement secure file upload to YetiForce
4. Add input validation and sanitization

### Performance Optimizations
1. Implement proper caching strategies
2. Add lazy loading for components
3. Optimize bundle size
4. Add loading skeletons

### Deployment Configuration
1. Environment variable management
2. Production build optimization
3. Security headers configuration
4. Database connection pooling

## Current Status
✅ All core features implemented and functional
✅ Development server running on port 5000
✅ Mock data and authentication working
🔄 Ready for YetiForce API integration
🔄 TypeScript configuration needs refinement
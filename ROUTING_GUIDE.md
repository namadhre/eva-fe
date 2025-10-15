# Routing Guide - EVA Medicare Portal

## Overview
The application now supports two separate dashboards with React Router:
- **Patient Dashboard** - `/patients` route
- **Admin Dashboard** - `/admin` route

## Routes

### 1. Root Route (`/`)
- **Redirects to:** `/patients`
- **Purpose:** Default entry point

### 2. Patient Route (`/patients`)
- **Component:** `PatientPage`
- **Features:**
  - Patient-focused dashboard
  - Health Score tracking
  - Vital Statistics
  - Appointments
  - Quick Actions
  - HeadsUp Health sync status

### 3. Admin Route (`/admin`)
- **Component:** `AdminPage`
- **Features:**
  - Admin Dashboard overview
  - Statistics cards (New Cases, Orders, Stock levels, AI Jobs)
  - Recent Activities feed
  - AI Processing status
  - Inventory Status
  - Orders tracking

## Navigation

### Switching Between Dashboards

Both dashboards have a "Switch Role" button in the header:

**From Patient Dashboard:**
- Click "Switch Role" → Navigate to `/admin`

**From Admin Dashboard:**
- Click "Switch Role" → Navigate to `/patients`

### Programmatic Navigation

```javascript
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();

// Navigate to admin
navigate('/admin');

// Navigate to patients
navigate('/patients');
```

## Component Structure

### Patient Dashboard (`/patients`)
```
PatientPage
├── Header (with Switch Role button)
├── Sidebar (Navigation menu)
└── Dashboard
    ├── Welcome Section
    ├── HealthScore Card
    ├── HeadsUpHealth Card
    ├── MyCases Card
    ├── VitalStats
    ├── QuickActions
    └── UpcomingAppointments
```

### Admin Dashboard (`/admin`)
```
AdminPage
├── AdminHeader (with Switch Role button)
├── AdminSidebar (7 navigation items)
└── AdminDashboard
    ├── AdminStatsCards (5 stat cards)
    ├── RecentActivities
    └── AdminInfoCards
        ├── AI Processing
        ├── Inventory Status
        └── Orders
```

## Redux State Management

### Patient State
- **Slice:** `dashboardSlice`
- **State Path:** `state.dashboard`
- **Data:** Health scores, vital stats, appointments, etc.

### Admin State
- **Slice:** `adminSlice`
- **State Path:** `state.admin`
- **Data:** Statistics, activities, AI processing, inventory, orders

### User State
- **Slice:** `userSlice`
- **State Path:** `state.user`
- **Data:** User profile, notifications (shared across both dashboards)

## File Structure

```
src/
├── pages/
│   ├── PatientPage.jsx       # Patient dashboard page
│   └── AdminPage.jsx          # Admin dashboard page
├── components/
│   ├── Header/                # Patient header
│   ├── Sidebar/               # Patient sidebar
│   ├── Dashboard/             # Patient dashboard content
│   ├── AdminHeader/           # Admin header
│   ├── AdminSidebar/          # Admin sidebar
│   ├── AdminDashboard/        # Admin dashboard content
│   ├── AdminStatsCards/       # Admin statistics cards
│   ├── RecentActivities/      # Recent activities feed
│   └── AdminInfoCards/        # AI, Inventory, Orders cards
├── redux/
│   ├── store.js               # Redux store configuration
│   └── slices/
│       ├── dashboardSlice.js  # Patient dashboard state
│       ├── adminSlice.js      # Admin dashboard state
│       └── userSlice.js       # User state
└── App.jsx                    # Router configuration
```

## Design Differences

### Color Scheme

**Patient Dashboard:**
- Logo: Teal (#20c997)
- User Avatar: Light blue background
- Active Nav: Dark (#212529)

**Admin Dashboard:**
- Logo: Orange (#fd7e14)
- User Avatar: Light orange background
- Active Nav: Dark (#212529)

### Navigation Items

**Patient Sidebar:**
1. Dashboard
2. My Health
3. Appointments
4. My Orders
5. Wellness

**Admin Sidebar:**
1. Overview (active by default)
2. Case Management
3. Doctor Management
4. Inventory
5. Orders & Payments
6. Audit Logs
7. Settings

## Responsive Behavior

Both dashboards are fully responsive:

### Desktop (>968px)
- Full sidebar with labels
- Multi-column layouts
- All features visible

### Tablet (481-968px)
- Icon-only sidebar
- Adjusted grid layouts
- Compact spacing

### Mobile (≤480px)
- Bottom navigation bar
- Single column layout
- Sticky header
- Touch-optimized

## Usage Examples

### 1. Direct URL Access

```
# Patient Dashboard
http://localhost:5173/patients

# Admin Dashboard
http://localhost:5173/admin

# Root (redirects to /patients)
http://localhost:5173/
```

### 2. Programmatic Navigation

```javascript
// In any component
import { useNavigate } from 'react-router-dom';

function MyComponent() {
  const navigate = useNavigate();
  
  const goToAdmin = () => {
    navigate('/admin');
  };
  
  const goToPatient = () => {
    navigate('/patients');
  };
  
  return (
    <div>
      <button onClick={goToAdmin}>Go to Admin</button>
      <button onClick={goToPatient}>Go to Patient</button>
    </div>
  );
}
```

### 3. Link Navigation

```javascript
import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav>
      <Link to="/patients">Patient Dashboard</Link>
      <Link to="/admin">Admin Dashboard</Link>
    </nav>
  );
}
```

## State Persistence

- Redux state persists across route changes
- User session maintained when switching dashboards
- No data loss when navigating between routes

## Future Enhancements

### Potential Additions
1. **Authentication Routes**
   - `/login`
   - `/logout`
   - Protected routes

2. **Sub-routes**
   - `/admin/cases`
   - `/admin/doctors`
   - `/admin/inventory`
   - `/patients/health`
   - `/patients/appointments`

3. **Role-based Access**
   - Check user role before rendering
   - Redirect unauthorized users
   - Show/hide features based on permissions

4. **Deep Linking**
   - Share specific views
   - Bookmark important pages
   - Email links to specific sections

5. **Route Guards**
   - Authentication checks
   - Authorization checks
   - Redirect to login if not authenticated

## Testing Routes

### Manual Testing

1. **Start the server:**
   ```bash
   npm run dev
   ```

2. **Test Patient Dashboard:**
   - Navigate to http://localhost:5173/patients
   - Verify all patient components load
   - Click "Switch Role" button
   - Should navigate to `/admin`

3. **Test Admin Dashboard:**
   - Navigate to http://localhost:5173/admin
   - Verify all admin components load
   - Click "Switch Role" button
   - Should navigate to `/patients`

4. **Test Root Redirect:**
   - Navigate to http://localhost:5173/
   - Should automatically redirect to `/patients`

5. **Test Browser Navigation:**
   - Use browser back/forward buttons
   - Should navigate between routes correctly

## Troubleshooting

### Issue: Routes not working
**Solution:** Ensure `BrowserRouter` wraps all routes in `App.jsx`

### Issue: 404 on refresh
**Solution:** Configure Vite to handle client-side routing:
```javascript
// vite.config.js
export default {
  // ... other config
  server: {
    historyApiFallback: true
  }
}
```

### Issue: Components not rendering
**Solution:** Check that page components import correct child components

### Issue: State not persisting
**Solution:** Verify Redux Provider wraps BrowserRouter in `App.jsx`

## Summary

The application now supports two complete dashboards:

✅ **Patient Dashboard** (`/patients`)
- Health tracking and monitoring
- Appointments and wellness data
- Patient-focused interface

✅ **Admin Dashboard** (`/admin`)
- System overview and statistics
- Activity monitoring
- Administrative controls

Both dashboards are:
- Fully responsive
- State-managed with Redux
- Navigable via "Switch Role" button
- Accessible via direct URLs

**Current URL:** http://localhost:5173
**Default Route:** `/patients`


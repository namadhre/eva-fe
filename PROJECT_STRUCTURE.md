# EVA Medicare - Patient Portal

## Project Structure

```
/home/mahendra/eva/fe/
├── src/
│   ├── redux/                          # Redux state management
│   │   ├── store.js                    # Redux store configuration
│   │   └── slices/
│   │       ├── dashboardSlice.js       # Dashboard state & actions
│   │       └── userSlice.js            # User state & actions
│   │
│   ├── components/                     # React components
│   │   ├── Header/                     # Top navigation header
│   │   │   ├── Header.jsx
│   │   │   └── Header.css
│   │   │
│   │   ├── Sidebar/                    # Left navigation sidebar
│   │   │   ├── Sidebar.jsx
│   │   │   └── Sidebar.css
│   │   │
│   │   ├── Dashboard/                  # Main dashboard layout
│   │   │   ├── Dashboard.jsx
│   │   │   └── Dashboard.css
│   │   │
│   │   ├── HealthScore/                # Health score card
│   │   │   ├── HealthScore.jsx
│   │   │   └── HealthScore.css
│   │   │
│   │   ├── HeadsUpHealth/              # HeadsUp Health sync status
│   │   │   ├── HeadsUpHealth.jsx
│   │   │   └── HeadsUpHealth.css
│   │   │
│   │   ├── MyCases/                    # Active cases card
│   │   │   ├── MyCases.jsx
│   │   │   └── MyCases.css
│   │   │
│   │   ├── VitalStats/                 # Vital statistics display
│   │   │   ├── VitalStats.jsx
│   │   │   └── VitalStats.css
│   │   │
│   │   ├── QuickActions/               # Quick action buttons
│   │   │   ├── QuickActions.jsx
│   │   │   └── QuickActions.css
│   │   │
│   │   └── UpcomingAppointments/       # Appointments list
│   │       ├── UpcomingAppointments.jsx
│   │       └── UpcomingAppointments.css
│   │
│   ├── App.jsx                         # Main App component
│   ├── App.css                         # Global app styles
│   ├── main.jsx                        # Application entry point
│   └── index.css                       # Global CSS reset & base styles
│
├── package.json                        # Dependencies & scripts
└── vite.config.js                      # Vite configuration
```

## Component Architecture

### Redux State Management

**Store Structure:**
- `dashboard`: Contains all dashboard-related data
  - `healthScore`: Overall wellness rating (85/100)
  - `headsUpHealth`: Sync status with HeadsUp Health
  - `myCases`: Active treatment cases
  - `vitalStats`: Latest vital statistics (Heart Rate, Blood Pressure, Sleep, Glucose, Steps)
  - `quickActions`: Available quick actions
  - `upcomingAppointments`: Scheduled appointments

- `user`: User profile information
  - `name`: User's full name
  - `initials`: User's initials for avatar
  - `role`: User role (Patient/Admin)
  - `notifications`: Notification count

**Actions:**
- `updateHealthScore`: Update the health score value
- `updateVitalStats`: Update vital statistics
- `addAppointment`: Add a new appointment
- `updateSyncStatus`: Update HeadsUp Health sync status
- `updateUser`: Update user profile
- `clearNotifications`: Clear notification count
- `addNotification`: Increment notification count

### Component Hierarchy

```
App (Redux Provider)
├── Header
│   ├── Logo & Title
│   ├── Switch Role Button
│   ├── Notification Icon (with badge)
│   └── User Profile
│
├── Sidebar
│   └── Navigation Menu
│       ├── Dashboard (active)
│       ├── My Health
│       ├── Appointments
│       ├── My Orders
│       └── Wellness
│
└── Dashboard
    ├── Welcome Section
    │   ├── Greeting
    │   └── Current Date
    │
    ├── Top Cards Row
    │   ├── HealthScore (with progress bar)
    │   ├── HeadsUpHealth (sync status)
    │   └── MyCases (active cases count)
    │
    ├── VitalStats Section
    │   ├── Heart Rate
    │   ├── Blood Pressure
    │   ├── Sleep
    │   ├── Glucose
    │   └── Steps
    │
    └── Bottom Row
        ├── QuickActions
        │   ├── View My Health Records
        │   ├── Book Appointment
        │   └── View Wellness Data
        │
        └── UpcomingAppointments
            ├── Follow-up Consultation
            └── Protocol Review
```

## Features

1. **Responsive Design**: Adapts to different screen sizes
2. **Redux State Management**: Centralized state with Redux Toolkit
3. **Modular Components**: Each component in its own folder with CSS
4. **Clean Code**: Well-organized, maintainable code structure
5. **Custom CSS**: No external CSS libraries, all custom styles
6. **Interactive UI**: Hover effects, transitions, and visual feedback

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technologies Used

- **React 19** - UI library
- **Redux Toolkit** - State management
- **Vite** - Build tool and dev server
- **CSS3** - Custom styling


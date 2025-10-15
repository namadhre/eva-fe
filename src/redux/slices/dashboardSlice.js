import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  healthScore: {
    score: 85,
    maxScore: 100,
  },
  headsUpHealth: {
    connected: true,
    lastSync: '2 hours ago',
  },
  myCases: {
    activeCases: 1,
  },
  vitalStats: [
    {
      id: 1,
      name: 'Heart Rate',
      value: '72 bpm',
      icon: 'heart',
      color: '#ff6b6b',
    },
    {
      id: 2,
      name: 'Blood Pressure',
      value: '120/80',
      icon: 'activity',
      color: '#4dabf7',
    },
    {
      id: 3,
      name: 'Sleep',
      value: '7.5 hrs',
      icon: 'moon',
      color: '#9775fa',
    },
    {
      id: 4,
      name: 'Glucose',
      value: '95 mg/dL',
      icon: 'droplet',
      color: '#51cf66',
    },
    {
      id: 5,
      name: 'Steps',
      value: '8,542',
      icon: 'steps',
      color: '#ff922b',
    },
  ],
  quickActions: [
    { id: 1, label: 'View My Health Records', icon: 'document' },
    { id: 2, label: 'Book Appointment', icon: 'calendar' },
    { id: 3, label: 'View Wellness Data', icon: 'chart' },
  ],
  upcomingAppointments: [
    {
      id: 1,
      title: 'Follow-up Consultation',
      date: '2025-10-15',
      time: '10:00 AM',
      doctor: 'Dr. Emily Chen',
    },
    {
      id: 2,
      title: 'Protocol Review',
      date: '2025-10-20',
      time: '3:00 PM',
      doctor: 'Dr. Emily Chen',
    },
  ],
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    updateHealthScore: (state, action) => {
      state.healthScore.score = action.payload;
    },
    updateVitalStats: (state, action) => {
      state.vitalStats = action.payload;
    },
    addAppointment: (state, action) => {
      state.upcomingAppointments.push(action.payload);
    },
    updateSyncStatus: (state, action) => {
      state.headsUpHealth = action.payload;
    },
  },
});

export const { updateHealthScore, updateVitalStats, addAppointment, updateSyncStatus } = dashboardSlice.actions;
export default dashboardSlice.reducer;


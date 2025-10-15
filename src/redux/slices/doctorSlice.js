import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  stats: {
    pendingLabReviews: 1,
    upcomingConsultations: 2,
    aiAlerts: 3,
  },
  aiAnalysisAlerts: [
    {
      id: 1,
      type: 'critical',
      title: 'Critical Biomarker Alert - Sarah Johnson',
      priority: 'High Priority',
      description: 'AI detected significantly low Vitamin D (18 ng/mL) and elevated LDL (145 mg/dL)',
      actionLabel: 'Review AI Report',
      bgColor: '#fff4e6',
      iconColor: '#fd7e14',
    },
    {
      id: 2,
      type: 'normal',
      title: 'New Lab Analysis Complete - John Doe',
      priority: 'Normal',
      description: 'Thyroid panel results within normal ranges. AI confidence: 94%',
      actionLabel: 'View Details',
      bgColor: '#e7f5ff',
      iconColor: '#4dabf7',
    },
    {
      id: 3,
      type: 'review',
      title: 'Hormone Panel Ready - Maria Garcia',
      priority: 'Review Needed',
      description: 'AI identified potential hormone imbalance. Manual review recommended.',
      actionLabel: 'Review Now',
      bgColor: '#e7f5ff',
      iconColor: '#4dabf7',
    },
  ],
  todaysSchedule: [
    {
      id: 1,
      time: '10:00 AM',
      title: 'Follow-up Consultation',
      patient: 'Emily Chen',
    },
    {
      id: 2,
      time: '3:00 PM',
      title: 'Protocol Review',
      patient: 'Emily Chen',
    },
  ],
  weeklyStats: {
    activePatients: 28,
    activePatientsChange: '+3 this week',
    casesThisWeek: 12,
    casesCompleted: '8 completed',
    consultationsThisWeek: 15,
    consultationsRemaining: '5 remaining',
  },
};

const doctorSlice = createSlice({
  name: 'doctor',
  initialState,
  reducers: {
    updateStats: (state, action) => {
      state.stats = { ...state.stats, ...action.payload };
    },
    addAlert: (state, action) => {
      state.aiAnalysisAlerts.unshift(action.payload);
    },
    removeAlert: (state, action) => {
      state.aiAnalysisAlerts = state.aiAnalysisAlerts.filter(
        (alert) => alert.id !== action.payload
      );
    },
    addScheduleItem: (state, action) => {
      state.todaysSchedule.push(action.payload);
    },
    updateWeeklyStats: (state, action) => {
      state.weeklyStats = { ...state.weeklyStats, ...action.payload };
    },
  },
});

export const { updateStats, addAlert, removeAlert, addScheduleItem, updateWeeklyStats } = doctorSlice.actions;
export default doctorSlice.reducer;


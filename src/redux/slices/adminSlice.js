import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  stats: {
    newCasesToday: 1,
    ordersPending: 5,
    outOfStock: 1,
    lowStock: 2,
    aiJobsRunning: 2,
  },
  recentActivities: [
    {
      id: 1,
      type: 'approved',
      title: 'Approved protocol P001',
      user: 'Dr. Emily Chen',
      timestamp: '2025-10-08 11:15:10',
      description: 'Protocol for Sarah Johnson',
      icon: 'check',
      iconColor: '#51cf66',
    },
    {
      id: 2,
      type: 'upload',
      title: 'Uploaded lab report',
      user: 'Sarah Johnson',
      timestamp: '2025-10-08 09:45:33',
      description: 'bloodwork_2025_10_10.pdf',
      icon: 'upload',
      iconColor: '#4dabf7',
    },
    {
      id: 3,
      type: 'inventory',
      title: 'Updated inventory',
      user: 'Admin User',
      timestamp: '2025-10-07 16:20:05',
      description: 'Added 50 units of PROD003',
      icon: 'activity',
      iconColor: '#9775fa',
    },
    {
      id: 4,
      type: 'notes',
      title: 'Added consultation notes',
      user: 'Dr. Emily Chen',
      timestamp: '2025-10-07 10:30:12',
      description: 'Case C001',
      icon: 'activity',
      iconColor: '#9775fa',
    },
  ],
  aiProcessing: {
    queueSize: 2,
    unit: 'jobs',
  },
  inventoryStatus: {
    totalProducts: 5,
  },
  orders: {
    today: 8,
    unit: 'orders',
  },
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    updateStats: (state, action) => {
      state.stats = { ...state.stats, ...action.payload };
    },
    addActivity: (state, action) => {
      state.recentActivities.unshift(action.payload);
    },
    updateAIProcessing: (state, action) => {
      state.aiProcessing = action.payload;
    },
    updateInventoryStatus: (state, action) => {
      state.inventoryStatus = action.payload;
    },
    updateOrders: (state, action) => {
      state.orders = action.payload;
    },
  },
});

export const { updateStats, addActivity, updateAIProcessing, updateInventoryStatus, updateOrders } = adminSlice.actions;
export default adminSlice.reducer;


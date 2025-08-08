import { configureStore } from '@reduxjs/toolkit';
import { authSlice } from '../features/auth/authSlice'; // Adjust the import path as necessary
import { taskSlice } from '../features/tasks/taskSlice'; // Adjust the import path as necessary

export const store = configureStore({
  reducer: {
    // Add your reducers here},
    auth: authSlice.reducer, // Assuming you have authSlice imported
    tasks: taskSlice.reducer, // Assuming you have taskSlice imported
  } 
});

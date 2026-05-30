import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@features/auth/slice";
import mentorshipReducer from "@features/mentorship/slice";
import chatReducer from "@features/chat/slice";
import jobsReducer from "@features/jobs-referrals/slice";
import notificationsReducer from "@features/notifications/slice";
import analyticsReducer from "@features/analytics/slice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    mentorship: mentorshipReducer,
    chat: chatReducer,
    jobs: jobsReducer,
    notifications: notificationsReducer,
    analytics: analyticsReducer,
  },
});

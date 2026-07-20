import { configureStore } from "@reduxjs/toolkit";
import appointmentReducer from "../features/appointments/appointmentSlice";
import doctorReducer from "../features/doctors/doctorSlice";
import authReducer from "../features/auth/authSlice";

const store = configureStore({
  reducer: {
    appointments: appointmentReducer,
    doctors: doctorReducer,
    auth: authReducer,
  },
});

export default store;
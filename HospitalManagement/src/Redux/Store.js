import { configureStore } from "@reduxjs/toolkit";
import departmentReducer from "./Department/DepartmentSlice";
import doctorReducer from "./Doctor/DoctorSlice"
import patientReducer from "./Patient/PatientSlice"
import appointmentReducer from "./Appointment/AppointmentSlice"
export const store = configureStore({
  reducer: {
    doctor: doctorReducer,
    patient: patientReducer,
    department: departmentReducer,
    appointment: appointmentReducer,
  },
});
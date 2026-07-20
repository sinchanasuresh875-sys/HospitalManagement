import { useEffect, useState } from "react";
import {
  FaUserMd,
  FaUsers,
  FaCalendarCheck,
} from "react-icons/fa";
import { getDashboard } from "../Services/dashbardservice";

function DashboardPage() {
  const username = localStorage.getItem("username") || "Admin";
  const hospitalName = localStorage.getItem("hospitalName") || "Hospital Management System";
  const [dashboard, setDashboard] = useState({
    totalDoctors: 0,
    totalPatients: 0,
    todayAppointments: 0,
    todayAppointmentList: [],
    doctorsOnDuty: [],
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await getDashboard();
      setDashboard(response.data);
    } catch (error) {
      console.error("Error fetching dashboard:", error);
    }
  };

  return (
    <div className="bg-gray-100 p-6 min-h-screen">
      {/* Header */}
       <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-6 text-white shadow-xl sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-3 inline-flex rounded-full bg-white/20 px-3 py-1 text-sm font-medium backdrop-blur">
                Dashboard Overview
              </p>
              <h1 className="text-2xl font-bold sm:text-3xl">
                Welcome back, {username}
              </h1>
              <p className="mt-2 text-sm text-blue-100 sm:text-base">
                {hospitalName}
              </p>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur">
              <p className="text-sm text-blue-100">Today</p>
              <p className="text-lg font-semibold">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
        </section>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500">Doctors</p>
              <h2 className="text-3xl font-bold">
                {dashboard.totalDoctors}
              </h2>
            </div>

            <FaUserMd className="text-blue-600 text-4xl" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500">Patients</p>
              <h2 className="text-3xl font-bold">
                {dashboard.totalPatients}
              </h2>
            </div>

            <FaUsers className="text-green-600 text-4xl" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500">Today's Appointments</p>
              <h2 className="text-3xl font-bold">
                {dashboard.todayAppointments}
              </h2>
            </div>

            <FaCalendarCheck className="text-orange-500 text-4xl" />
          </div>
        </div>

      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

        {/* Today's Appointments */}
        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-xl font-bold mb-4">
            Today's Appointments
          </h2>

          <table className="w-full">

            <thead>
              <tr className="border-b text-left">
                <th className="py-2">Patient</th>
                <th>Doctor</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {dashboard.todayAppointmentList.length > 0 ? (
                dashboard.todayAppointmentList.map((appointment) => (
                  <tr
                    key={appointment.id}
                    className="border-b"
                  >
                    <td className="py-3">
                      {appointment.patientName}
                    </td>

                    <td>
                      {appointment.doctorName}
                    </td>

                    <td>
                      {appointment.time}
                    </td>

                    <td>
                      {appointment.status}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center py-5 text-gray-500"
                  >
                    No appointments today
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        {/* Doctors On Duty */}
        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-xl font-bold mb-4">
            Doctors On Duty
          </h2>

          {dashboard.doctorsOnDuty.length > 0 ? (
            dashboard.doctorsOnDuty.map((doctor) => (
              <div
                key={doctor.id}
                className="flex justify-between border-b py-3"
              >
                <span>{doctor.name}</span>

                <span className="text-gray-500">
                  {doctor.department}
                </span>
              </div>
            ))
          ) : (
            <p className="text-gray-500">
              No doctors available
            </p>
          )}

        </div>

      </div>
    </div>
  );
}

export default DashboardPage;
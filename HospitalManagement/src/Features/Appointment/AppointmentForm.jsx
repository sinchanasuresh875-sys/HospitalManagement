import { useMemo } from "react";

function AppointmentForm({
    formData = {},
    handleChange,
    handleSubmit,
    departments = [],
    doctors = [],
    patients = [],
    closeForm,

}) {

    // Show only doctors of selected department
    const filteredDoctors = useMemo(() => {

        if (!formData.departmentId)
            return [];

        return doctors.filter(
            (doctor) =>
                String(doctor.departmentId) === String(formData.departmentId)
        );

    }, [doctors, formData.departmentId]);
    console.log("Selected Department:", formData.departmentId);
    console.log("Doctors Data:", doctors);

    return (
        <form
            onSubmit={handleSubmit}
            className="mb-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Patient */}
                <select
                    name="patientId"
                    value={formData.patientId}
                    onChange={handleChange}
                    className="border rounded-lg px-3 py-2"
                    required
                >
                    <option value="">Select Patient</option>

                    {patients.map((patient) => (
                        <option key={patient.id} value={patient.id}>
                            {patient.name}
                        </option>
                    ))}
                </select>

                {/* Department */}
                <select
                    name="departmentId"
                    value={formData.departmentId}
                    onChange={handleChange}
                    className="border rounded-lg px-3 py-2"
                    required
                >
                    <option value="">Select Department</option>

                    {departments.map((department) => (
                        <option
                            key={department.id}
                            value={department.id}
                        >
                            {department.departmentName}
                        </option>
                    ))}
                </select>

                {/* Doctor */}
                <select
                    name="doctorId"
                    value={formData.doctorId}
                    onChange={handleChange}
                    className="border rounded-lg px-3 py-2"
                    required
                    disabled={!formData.departmentId}
                >
                    <option value="">Select Doctor</option>
                    {doctors.map((doctor) => (
                        <option
                            key={doctor.id}
                            value={doctor.id}
                        >
                            {doctor.name} - {doctor.specialization}
                        </option>
                    ))}
                </select>

                {/* Date */}
                <input
                    type="date"
                    name="appointmentDate"
                    value={formData.appointmentDate}
                    onChange={handleChange}
                    className="border rounded-lg px-3 py-2"
                    required
                />

                {/* Time */}
                <input
                    type="time"
                    name="appointmentTime"
                    value={formData.appointmentTime}
                    onChange={handleChange}
                    className="border rounded-lg px-3 py-2"
                    required
                />

                {/* Status */}
                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="border rounded-lg px-3 py-2"
                >
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                </select>

            </div>

            <div className="flex gap-3 mt-6">
                <button
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
                >
                    Save Appointment
                </button>

                <button
                    type="button"
                    onClick={closeForm}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded-lg"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}

export default AppointmentForm;
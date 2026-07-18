import CommonButton from "../../Common/Buttons/Button";

function AppointmentTable({
    appointments,
    handleDelete,
    handleEdit,
}) {
    if (appointments.length === 0) {
        return (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center text-gray-500">
                No appointments found.
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">

            <div className="overflow-x-auto">

                <table className="min-w-full">

                    <thead className="bg-blue-600 text-white">
                        <tr>
                            <th className="px-5 py-3 text-left">Patient</th>
                            <th className="px-5 py-3 text-left">Department</th>
                            <th className="px-5 py-3 text-left">Doctor</th>
                            <th className="px-5 py-3 text-left">Date</th>
                            <th className="px-5 py-3 text-left">Time</th>
                            <th className="px-5 py-3 text-left">Status</th>
                            <th className="px-5 py-3 text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {appointments.map((appointment) => (

                            <tr
                                key={appointment.id}
                                className="border-b hover:bg-gray-50"
                            >

                                <td className="px-5 py-4">
                                    {appointment.patientName}
                                </td>

                                <td className="px-5 py-4">
                                    {appointment.departmentName}
                                </td>

                                <td className="px-5 py-4">
                                    {appointment.doctorName}
                                </td>

                                <td className="px-5 py-4">
                                    {appointment.appointmentDate}
                                </td>

                                <td className="px-5 py-4">
                                    {appointment.appointmentTime}
                                </td>

                                <td className="px-5 py-4">

                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-medium
                    ${appointment.status === "Scheduled"
                                                ? "bg-yellow-100 text-yellow-700"
                                                : appointment.status === "Completed"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                            }`}
                                    >
                                        {appointment.status}
                                    </span>

                                </td>

                                <td className="px-5 py-4">

                                    <div className="flex justify-center gap-2">
                                        <CommonButton
                                            text="Delete"
                                            bgColor="bg-blue-600"
                                            hoverColor="hover:bg-red-700"
                                            onClick={() =>
                                                handleDelete(appointment.id)
                                            }
                                        />

                                    </div>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default AppointmentTable;
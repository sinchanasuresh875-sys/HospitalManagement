import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import AppointmentForm from "./AppointmentForm";
import AppointmentTable from "./AppointmentTable";

import { getAllAppointments, addAppointment, deleteAppointment } from "../../Services/appointmentservice";
import { setAppointments } from "../../Redux/Appointment/AppointmentSlice";


function AppointmentPage() {
    const dispatch = useDispatch();

    const appointments = useSelector(
        (state) => state.appointment.appointments
    );

    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        patientId: "",
        departmentId: "",
        doctorId: "",
        appointmentDate: "",
        appointmentTime: "",
        status: "Scheduled",
    });
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

    };
    const handleDelete = async (id) => {

        try {

            await deleteAppointment(id);

            alert("Appointment Deleted Successfully");

            // refresh table
            fetchAppointments();

        } catch (error) {

            console.log("Delete Error:", error);

            alert("Failed to delete appointment");

        }

    };
    const handleEdit = (appointment) => {

        console.log("Edit appointment:", appointment);

    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const response = await addAppointment(formData);

            console.log("Appointment Added:", response.data);

            alert("Appointment Added Successfully");

            // refresh table data
            fetchAppointments();

            // close form
            setShowForm(false);

            // reset form
            setFormData({
                patientId: "",
                departmentId: "",
                doctorId: "",
                appointmentDate: "",
                appointmentTime: "",
                status: "Scheduled",
            });


        } catch (error) {

            console.log("Add Appointment Error:", error);

            alert("Failed to add appointment");

        }
    };
    const departments = useSelector(
        (state) => state.department.departments
    );

    const doctors = useSelector(
        (state) => state.doctor.doctors
    );

    const patients = useSelector(
        (state) => state.patient.patients
    );

    const fetchAppointments = async () => {
        try {
            const response = await getAllAppointments();
            dispatch(setAppointments(response.data));
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    return (
        <div className="p-6">

            {/* Header */}
            <div className="flex justify-between items-center mb-6">

                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Appointment Management
                    </h1>
                    <p className="text-gray-600 mt-2">
                        Manage patient appointments efficiently.
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                >
                    + Add Appointment
                </button>

            </div>

            {showForm && (
                <AppointmentForm
                    formData={formData}
                    handleChange={handleChange}
                    handleSubmit={handleSubmit}
                    departments={departments}
                    doctors={doctors}
                    patients={patients}
                    closeForm={() => setShowForm(false)}
                />
            )}
            {/* Table */}
            <AppointmentTable
                appointments={appointments}
                handleDelete={handleDelete}
                handleEdit={handleEdit}
            />
        </div>
    );
}

export default AppointmentPage;
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import CommonButton from "../../Common/Buttons/Button";

import {
    getAllPatients,
    addPatient as addPatientAPI,
    deletePatient as deletePatientAPI,
} from "../../Services/patientservice";

import {
    setPatients,
    addPatient as addPatientRedux,
    deletePatient as deletePatientRedux,
} from "../../Redux/Patient/PatientSlice";

function PatientPage() {
    const dispatch = useDispatch();

    const patients = useSelector(
        (state) => state.patient.patients
    );

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        age: "",
        gender: "",
        bloodGroup: "",
        phone: "",
        email: "",
        address: "",
    });

    useEffect(() => {
        fetchPatients();
    }, []);

    const fetchPatients = async () => {
        try {
            setLoading(true);

            const response = await getAllPatients();

            dispatch(setPatients(response.data));

            setError(null);
        } catch (error) {
            console.log(error);
            setError("Failed to fetch patients");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const patientData = {
            name: formData.name,
            age: Number(formData.age),
            gender: formData.gender,
            bloodGroup: formData.bloodGroup,
            phone: formData.phone,
            email: formData.email,
            address: formData.address,
        };

        try {
            const response = await addPatientAPI(patientData);

            dispatch(addPatientRedux(response.data));

            alert("Patient Added Successfully");

            setFormData({
                name: "",
                age: "",
                gender: "",
                bloodGroup: "",
                phone: "",
                email: "",
                address: "",
            });

            setShowForm(false);
        } catch (error) {
            console.log(error);
            alert("Failed to Add Patient");
        }
    };

    // Delete Patient
    const handleDelete = async (id) => {
        if (!window.confirm("Delete this patient?")) return;

        try {
            await deletePatientAPI(id);

            dispatch(deletePatientRedux(id));
        } catch (error) {
            console.log(error);
            alert("Delete Failed");
        }
    };

    // Handle Form Inputs
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Dashboard Counts
    const totalPatients = patients.length;

    const malePatients = patients.filter(
        (patient) => patient.gender === "Male"
    ).length;

    const femalePatients = patients.filter(
        (patient) => patient.gender === "Female"
    ).length;
    return (
        <div className="p-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Patient Management
                    </h1>
                    <p className="text-gray-500">
                        Manage all patients from one place.
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                >
                    {showForm ? "Cancel" : "+ Add Patient"}
                </button>
            </div>

            {/* Add Patient Form */}
            {showForm && (
                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-xl shadow p-5 mb-6"
                >
                    <div className="grid md:grid-cols-2 gap-4">

                        <input
                            type="text"
                            name="name"
                            placeholder="Patient Name"
                            value={formData.name}
                            onChange={handleChange}
                            className="border rounded-lg px-3 py-2"
                        />

                        <input
                            type="number"
                            name="age"
                            placeholder="Age"
                            value={formData.age}
                            onChange={handleChange}
                            className="border rounded-lg px-3 py-2"
                        />

                        <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            className="border rounded-lg px-3 py-2"
                        >
                            <option value="">Select Gender</option>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                        </select>

                        <input
                            type="text"
                            name="bloodGroup"
                            placeholder="Blood Group"
                            value={formData.bloodGroup}
                            onChange={handleChange}
                            className="border rounded-lg px-3 py-2"
                        />

                        <input
                            type="text"
                            name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                            className="border rounded-lg px-3 py-2"
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            className="border rounded-lg px-3 py-2"
                        />

                        <textarea
                            name="address"
                            placeholder="Address"
                            value={formData.address}
                            onChange={handleChange}
                            className="border rounded-lg px-3 py-2 md:col-span-2"
                        />

                    </div>

                    <button
                        type="submit"
                        className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                    >
                        Save Patient
                    </button>
                </form>
            )}

            {/* Error */}
            {error && (
                <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5">
                    {error}
                </div>
            )}

            {/* Dashboard Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

                <div className="bg-white rounded-xl shadow p-5">
                    <h3 className="text-gray-500">Total Patients</h3>
                    <p className="text-3xl font-bold">{totalPatients}</p>
                </div>

                <div className="bg-white rounded-xl shadow p-5">
                    <h3 className="text-gray-500">Male Patients</h3>
                    <p className="text-3xl font-bold">{malePatients}</p>
                </div>

                <div className="bg-white rounded-xl shadow p-5">
                    <h3 className="text-gray-500">Female Patients</h3>
                    <p className="text-3xl font-bold">{femalePatients}</p>
                </div>

            </div>

            {/* Loading */}
            {loading ? (
                <div className="text-center py-10 text-lg">
                    Loading Patients...
                </div>
            ) : patients.length === 0 ? (
                <div className="text-center bg-white rounded-xl shadow p-8">
                    No Patients Found
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

                    {patients.map((patient) => (

                        <div
                            key={patient.id}
                            className="bg-white rounded-xl shadow p-5 border"
                        >

                            <div className="flex justify-between items-center mb-3">

                                <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex justify-center items-center font-bold">
                                    {patient.name.charAt(0).toUpperCase()}
                                </div>

                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                                    {patient.gender}
                                </span>

                            </div>

                            <h2 className="text-xl font-semibold">
                                {patient.name}
                            </h2>

                            <div className="mt-3 text-gray-600 space-y-1">

                                <p>
                                    <strong>Age:</strong> {patient.age}
                                </p>

                                <p>
                                    <strong>Blood Group:</strong> {patient.bloodGroup}
                                </p>

                                <p>
                                    <strong>Phone:</strong> {patient.phone}
                                </p>

                                <p>
                                    <strong>Email:</strong> {patient.email}
                                </p>

                                <p>
                                    <strong>Address:</strong> {patient.address}
                                </p>

                            </div>

                            <div className="mt-5 flex gap-2">

                                <CommonButton
                                    text="Delete"
                                    bgColor="bg-red-600"
                                    hoverColor="hover:bg-red-700"
                                    onClick={() => handleDelete(patient.id)}
                                />

                                <CommonButton
                                    text="View"
                                    bgColor="bg-blue-600"
                                    hoverColor="hover:bg-blue-700"
                                    onClick={() =>
                                        alert(`Viewing ${patient.name}`)
                                    }
                                />

                            </div>

                        </div>

                    ))}

                </div>
            )}
        </div>
    );
}

export default PatientPage;
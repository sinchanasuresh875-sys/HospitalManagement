import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";


import CommonButton from "../../Common/Buttons/Button";


import {
  getAllDoctors,
  addDoctor as addDoctorAPI,
  deleteDoctor as deleteDoctorAPI

} from "../../Services/doctorservice";


import {
  setDoctors,
  addDoctor as addDoctorRedux,
  deleteDoctor as deleteDoctorRedux

} from "../../Redux/Doctor/DoctorSlice";


function DoctorPage() {
  const dispatch = useDispatch();
  const doctors = useSelector(
    (state) => state.doctor.doctors
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    experience: "",
    availability: "",
    email: "",
  });

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        const response = await getAllDoctors();
        console.log(response.data);
        dispatch(
          setDoctors(response.data)
        );
        setError(null);
      }
      catch (error) {
        console.log(error);
        setError(
          "Failed to fetch doctors"
        );
      }
      finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [dispatch]);
const handleSubmit = async (e) => {

  e.preventDefault();


  const doctorData = {
    name: formData.name.trim(),
    specialization: formData.specialization.trim(),
    email: formData.email.trim(),
    experience: Number(formData.experience),
    availability: formData.availability
  };


  if (
    !doctorData.name ||
    !doctorData.specialization ||
    !doctorData.email ||
    !doctorData.availability ||
    !doctorData.experience
  ) {
    alert("Please fill all fields");
    return;
  }


  try {

    const response = await addDoctorAPI(doctorData);


    dispatch(
      addDoctorRedux(response.data)
    );


    alert("Doctor Added Successfully");


    setFormData({
      name: "",
      specialization: "",
      experience: "",
      availability: "",
      email: ""
    });


    setShowForm(false);


  } catch (error) {

    console.log("Add Doctor Error:", error.response?.data || error.message);

    alert("Failed to add doctor");

  }


  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDelete = async (id) => {


    if (!window.confirm("Delete this doctor?"))
      return;


    try {


      await deleteDoctorAPI(id);


      // remove from redux

      dispatch(
        deleteDoctorRedux(id)
      );



      alert(
        "Doctor Deleted Successfully"
      );



    }
    catch (error) {

      console.log(error);

      alert(
        "Delete Failed"
      );

    }

  };

  const totalDoctors = doctors.length;
  const availableToday = doctors.filter((doctor) => doctor.availability === "available today").length;
  const onleave = doctors.filter((doctor) => doctor.availability === "On Leave").length;

  return (
    <div className="p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Doctor Management</h1>
          <p className="text-gray-600 mt-2">
            Manage doctors, specialties, and appointments from one place.
          </p>
        </div>

        <button
          onClick={() => setShowForm((prev) => !prev)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-sm"
        >
          {showForm ? "Cancel" : "+ Add Doctor"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Doctor Name"
              className="rounded-lg border border-gray-300 px-3 py-2"
            />
            <input
              type="text"
              name="specialization"
              value={formData.specialization}
              onChange={handleChange}
              placeholder="specialization"
              className="rounded-lg border border-gray-300 px-3 py-2"
            />
            <input
              type="text"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              placeholder="Experience"
              className="rounded-lg border border-gray-300 px-3 py-2"
            />
            <select
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              className="rounded-lg border border-gray-300 px-3 py-2"
            >
              <option value="available today">available today</option>
              <option value="on leave">On Leave</option>
            </select>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="rounded-lg border border-gray-300 px-3 py-2 md:col-span-2"
            />
          </div>

          <button
            type="submit"
            className="mt-4 rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
          >
            Save Doctor
          </button>
        </form>
      )}

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <p className="text-sm text-gray-500">Total Doctors</p>
          <p className="text-2xl font-bold text-gray-800">{loading ? "..." : totalDoctors}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <p className="text-sm text-gray-500">available today</p>
          <p className="text-2xl font-bold text-gray-800">{loading ? "..." : availableToday}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <p className="text-sm text-gray-500">On Leave</p>
          <p className="text-2xl font-bold text-gray-800">{loading ? "..." : onleave}</p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-lg text-gray-600 animate-pulse">Loading doctors data...</div>
        </div>
      ) : doctors.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-150 p-6 text-gray-500">
          No doctors found. Try adding a new doctor.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
          {doctors.map((doctor) => {
            const avatarChar = doctor.name
              ? (doctor.name.startsWith("Dr. ")
                ? doctor.name.substring(4).charAt(0)
                : doctor.name.charAt(0))
              : "D";

            return (
              <div
                key={doctor.id}
                className="bg-linear-to-br from-blue-50 to-white rounded-2xl shadow-md border border-blue-100 p-5 hover:shadow-lg transition"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg">
                    {avatarChar.toUpperCase()}
                  </div>
                  <span className="text-sm px-3 py-1 rounded-full bg-green-100 text-green-700">
                    {doctor.availability}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-gray-800">{doctor.name}</h3>
                <p className="text-sm text-blue-600 font-medium mt-1">{doctor.specialization}</p>

                <div className="mt-4 space-y-2 text-sm text-gray-600">
                  <p><span className="font-semibold">Experience:</span> {doctor.experience}</p>
                  <p><span className="font-semibold">Email:</span> {doctor.email}</p>
                </div>

                <div className="mt-5 flex gap-2">
                  <CommonButton
                    text="Delete"
                    bgColor="bg-blue-600"
                    hoverColor="hover:bg-red-700"
                    onClick={() => handleDelete(doctor.id)}
                  />
                  <CommonButton
                    text="Schedule"
                    bgColor="bg-gray-200"
                    hoverColor="hover:bg-gray-300"
                    textColor="text-gray-700"
                    onClick={() => alert(`Schedule for ${doctor.name}`)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default DoctorPage;

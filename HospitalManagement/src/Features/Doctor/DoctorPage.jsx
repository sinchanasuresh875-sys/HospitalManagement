import { useEffect, useState } from "react";
import CommonButton from "../../Common/Buttons/Button";
function DoctorPage() {
  const defaultDoctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cardiology",
      experience: "12 years",
      availability: "Available Today",
      email: "sarah.johnson@hms.com",
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Neurology",
      experience: "9 years",
      availability: "In Clinic",
      email: "michael.chen@hms.com",
    },
    {
      id: 3,
      name: "Dr. Aisha Rahman",
      specialty: "Pediatrics",
      experience: "7 years",
      availability: "On Leave",
      email: "aisha.rahman@hms.com",
    },
  ];
  

  const handleDelete = (id) => {
  const updatedDoctors = doctors.filter((doctor) => doctor.id !== id);
  setDoctors(updatedDoctors);
};
  const [doctors, setDoctors] = useState(() => {
    if (typeof window === "undefined") {
      return defaultDoctors;
    }

    const storedDoctors = localStorage.getItem("doctors");
    return storedDoctors ? JSON.parse(storedDoctors) : defaultDoctors;
  });

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    specialty: "",
    experience: "",
    availability: "Available Today",
    email: "",
  });

  useEffect(() => {
    localStorage.setItem("doctors", JSON.stringify(doctors));
  }, [doctors]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.specialty.trim() || !formData.email.trim()) {
      alert("Please fill in the name, specialty, and email.");
      return;
    }

      const newId =
  doctors.length > 0
    ? Math.max(...doctors.map((doctor) => doctor.id)) + 1
    : 1;

    const newDoctor = {
      id: newId,
      ...formData,
      name: formData.name.trim(),
      specialty: formData.specialty.trim(),
      email: formData.email.trim(),
    };

    setDoctors((prev) => [newDoctor, ...prev]);
    setFormData({
      name: "",
      specialty: "",
      experience: "",
      availability: "Available Today",
      email: "",
    });
    setShowForm(false);
  };

  const totalDoctors = doctors.length;
  const availableToday = doctors.filter((doctor) => doctor.availability === "Available Today").length;
  const onleave=doctors.filter((doctor) => doctor.availability === "On Leave").length;
  const specialties = new Set(doctors.map((doctor) => doctor.specialty)).size;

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
              name="specialty"
              value={formData.specialty}
              onChange={handleChange}
              placeholder="Specialty"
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
              <option value="Available Today">Available Today</option>
              <option value="In Clinic">In Clinic</option>
              <option value="On Leave">On Leave</option>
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <p className="text-sm text-gray-500">Total Doctors</p>
          <p className="text-2xl font-bold text-gray-800">{totalDoctors}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <p className="text-sm text-gray-500">Available Today</p>
          <p className="text-2xl font-bold text-gray-800">{availableToday}</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
          <p className="text-sm text-gray-500">On Leave</p>
          <p className="text-2xl font-bold text-gray-800">{onleave}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
        {doctors.map((doctor) => (
          <div
            key={doctor.id}
            className="bg-linear-to-br from-blue-50 to-white rounded-2xl shadow-md border border-blue-100 p-5 hover:shadow-lg transition"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg">
                {doctor.name.charAt(4)}
              </div>
              <span className="text-sm px-3 py-1 rounded-full bg-green-100 text-green-700">
                {doctor.availability}
              </span>
            </div>

            <h3 className="text-lg font-semibold text-gray-800">{doctor.name}</h3>
            <p className="text-sm text-blue-600 font-medium mt-1">{doctor.specialty}</p>

            <div className="mt-4 space-y-2 text-sm text-gray-600">
              <p><span className="font-semibold">Experience:</span> {doctor.experience}</p>
              <p><span className="font-semibold">Email:</span> {doctor.email}</p>
            </div>

            <div className="mt-5 flex gap-2">
             <CommonButton text="Delete" bgColor="bg-blue-600" hoverColor="hover:bg-red-700"
                 onClick={() => handleDelete(doctor.id)}
              />
             <CommonButton text="Schedule" bgColor="bg-gray-200" hoverColor="hover:bg-gray-300" textColor="text-gray-700"
                onClick={() => alert(`Schedule for ${doctor.name}`)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DoctorPage;

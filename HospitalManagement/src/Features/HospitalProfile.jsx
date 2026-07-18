import { useState } from "react";
import { saveHospitalProfile } from "../Services/hospitalProfileService";
function HospitalProfile() {
  const [hospital, setHospital] = useState({
    hospitalName: "",
    logo: null,
    address: "",
    phone: "",
    email: "",
    workingHours: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setHospital((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setHospital((prev) => ({
      ...prev,
      logo: e.target.files[0],
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("hospitalName", hospital.hospitalName);
    formData.append("logo", hospital.logo);
    formData.append("address", hospital.address);
    formData.append("phone", hospital.phone);
    formData.append("email", hospital.email);
    formData.append("workingHours", hospital.workingHours);

    try {
      const response = await saveHospitalProfile(formData);

      console.log(response.data);
      alert("Hospital profile saved successfully!");
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-8">
        <h2 className="text-2xl font-bold text-blue-600 mb-6">
          🏥 Hospital Profile
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Hospital Name */}
            <div>
              <label className="block mb-2 font-medium">
                Hospital Name
              </label>
              <input
                type="text"
                name="hospitalName"
                value={hospital.hospitalName}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Enter hospital name"
              />
            </div>

            {/* Logo */}
            <div>
              <label className="block mb-2 font-medium">
                Hospital Logo
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block mb-2 font-medium">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={hospital.phone}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Enter phone number"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 font-medium">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={hospital.email}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Enter email"
              />
            </div>

            {/* Working Hours */}
            <div className="md:col-span-2">
              <label className="block mb-2 font-medium">
                Working Hours
              </label>
              <input
                type="text"
                name="workingHours"
                value={hospital.workingHours}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Example: 9:00 AM - 9:00 PM"
              />
            </div>

            {/* Address */}
            <div className="md:col-span-2">
              <label className="block mb-2 font-medium">
                Address
              </label>
              <textarea
                name="address"
                rows="4"
                value={hospital.address}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Enter hospital address"
              />
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded-lg transition"
            >
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default HospitalProfile;
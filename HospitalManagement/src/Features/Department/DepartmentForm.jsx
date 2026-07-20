import { useState } from "react";
import { useDispatch } from "react-redux";
import { addDepartment } from "../../Redux/Department/DepartmentSlice";
import { addDepartment as addDepartmentAPI } from "../../Services/departmentservice";

function DepartmentForm({ closeForm }) {
  const dispatch = useDispatch();

  const [departmentName, setDepartmentName] = useState("");

  const handleSubmit = async () => {
    if (departmentName.trim() === "") {
      alert("Enter Department Name");
      return;
    }

    try {
      const response = await addDepartmentAPI({
        departmentName,
      });

      dispatch(addDepartment(response.data));

      setDepartmentName("");
      closeForm();
    } catch (error) {
      console.log(error);
      alert("Failed to add department");
    }
  };

  return (
    <div className="border rounded-lg p-5 shadow mb-5 bg-white">
      <h2 className="text-xl font-semibold mb-4">
        Add Department
      </h2>

      <input
        type="text"
        placeholder="Department Name"
        value={departmentName}
        onChange={(e) => setDepartmentName(e.target.value)}
        className="border p-2 rounded w-full"
      />

      <div className="mt-5 flex gap-3">
        <button
          onClick={handleSubmit}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Save
        </button>

        <button
          onClick={closeForm}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default DepartmentForm;
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addDepartment } from "../../Redux/Department/DepartmentSlice";

function DepartmentForm({ closeForm }) {
  const dispatch = useDispatch();

  const departments = useSelector(
    (state) => state.department.departments
  );

  const [departmentName, setDepartmentName] = useState("");

  const handleSubmit = () => {
    if (departmentName.trim() === "") {
      alert("Enter Department Name");
      return;
    }

    const newId =
      departments.length > 0
        ? Math.max(...departments.map((dept) => dept.id)) + 1
        : 1;

    dispatch(
      addDepartment({
        id: newId,
        departmentName,
      })
    );

    setDepartmentName("");
    closeForm();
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
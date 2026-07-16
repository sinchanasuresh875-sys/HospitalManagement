import { useSelector } from "react-redux";
import { useState } from "react";
import DepartmentTable from "./DepartmentTable";
import DepartmentForm from "./DepartmentForm";

function DepartmentPage() {
  const departments = useSelector(
    (state) => state.department.departments
  );

  const [showForm, setShowForm] = useState(false);


  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Department Management
        </h1>

        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          + Add Department
        </button>

      </div>

      {showForm && (
        <DepartmentForm
          closeForm={() => setShowForm(false)}
        />
      )}

      <DepartmentTable departments={departments} />

    </div>
  );
}

export default DepartmentPage;
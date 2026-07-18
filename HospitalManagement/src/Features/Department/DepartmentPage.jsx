import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import DepartmentTable from "./DepartmentTable";
import DepartmentForm from "./DepartmentForm";

import { getAllDepartments } from "../../Services/departmentservice";
import { setDepartments } from "../../Redux/Department/DepartmentSlice";

function DepartmentPage() {

  const dispatch = useDispatch();

  const departments = useSelector(
    (state) => state.department.departments
  );

  const [showForm, setShowForm] = useState(false);

  const fetchDepartments = async () => {
    try {
      const response = await getAllDepartments();

      dispatch(setDepartments(response.data));

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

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
import React from "react";
import { useDispatch } from "react-redux";
import {
  deleteDepartment,
} from "../../Redux/Department/DepartmentSlice";

function DepartmentTable({ departments }) {
  const dispatch = useDispatch();

  return (
    <div className="flex justify-center mt-5">
      <table className="border border-black border-collapse w-3/4">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">ID</th>
            <th className="border p-2">Department Name</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {departments.map((ele) => (
            <tr key={ele.id}>
              <td className="border p-2">{ele.id}</td>

              <td className="border p-2">
                {ele.departmentName}
              </td>

              <td className="border p-2 space-x-2">
                <button
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  className="bg-red-600 text-white px-3 py-1 rounded"
                  onClick={() => dispatch(deleteDepartment(ele.id))}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DepartmentTable;
import { useState } from "react";
import Sidebar from "../../Common/Layout/Sidebar";
import Navbar from "../../Common/Layout/Navbar";
import DepartmentPage from "../../Features/Department/DepartmentPage";
import DoctorPage from "../../Features/Doctor/DoctorPage";

function Dashboard() {
  const [activeView, setActiveView] = useState("department");

  const renderContent = () => {
    switch (activeView) {
      case "doctor":
        return <DoctorPage />;
      case "department":
      default:
        return <DepartmentPage />;
    }
  };

  return (
    <div className="flex h-screen">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />

      <div className="flex-1">
        <Navbar />

        <div className="p-6 bg-gray-100 min-h-screen">{renderContent()}</div>
      </div>
    </div>
  );
}

export default Dashboard;
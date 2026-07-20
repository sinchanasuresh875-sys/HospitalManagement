import { useState } from "react";
import Sidebar from "../../Common/Layout/Sidebar";
import Navbar from "../../Common/Layout/Navbar";
import DoctorPage from "../../Features/Doctor/DoctorPage";
import PatientPage from "../../Features/Patient/PatientPage";
import DepartmentPage from "../../Features/Department/DepartmentPage";
import Footer from "./Footer";
import AppointmentPage from "../../Features/Appointment/AppointmentPage";
import HospitalProfile from "../../Features/HospitalProfile";
import DashboardPage from "../../Features/Dashboardpage";

function DashboardHome() {
     const username = localStorage.getItem("username");
    const [activeView, setActiveView] = useState("dashboard");
    const renderContent = () => {

        switch (activeView) {
            case "doctor":
                return <DoctorPage />;

            case "patient":
                return <PatientPage />;

            case "department":
                return <DepartmentPage />;

            case "appointment":
                return <AppointmentPage />;

            case "settings":
                return <HospitalProfile />;

            default:
                return <DashboardPage />;
        }
    };

    return (

        <div className="flex flex-col h-screen">

            <div className="flex flex-1 bg-gray-100">

                <Sidebar
                    activeView={activeView}
                    setActiveView={setActiveView}
                />
                <div className="flex-1 flex flex-col overflow-hidden">

                    <Navbar />

                    <main className="flex-1 overflow-y-auto p-6">
                        {renderContent()}
                    </main>

                </div>

            </div>

            <Footer />

        </div>
    );
}

export default DashboardHome;
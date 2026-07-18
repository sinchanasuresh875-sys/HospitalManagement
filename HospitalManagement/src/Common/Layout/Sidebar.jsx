import {
  LayoutDashboard,
  Building2,
  Users,
  Stethoscope,
  Calendar,
  Cog,
} from "lucide-react";

function Sidebar({ activeView, setActiveView }) {
  const menuItems = [
    { key: "dashboard", label: "Dashboard", icon: <LayoutDashboard /> },
    { key: "department", label: "Department", icon: <Building2 /> },
    { key: "doctor", label: "Doctors", icon: <Stethoscope /> },
    { key: "patient", label: "Patient", icon: <Users /> },
    { key: "appointment", label: "Appointment", icon: <Calendar /> },
    { key: "settings", label: "Settings", icon: <Cog /> },
  ];

  return (
    <div className="w-64 bg-blue-700 text-white h-screen p-5">
      <h1 className="text-2xl font-bold mb-10">HMS</h1>

      <ul className="space-y-3">
        {menuItems.map((item) => {
          const isActive = activeView === item.key;

          return (
            <li key={item.key}>
              <button
                onClick={() => setActiveView(item.key)}
                className={`flex items-center gap-3 w-full rounded-lg px-3 py-2 text-left transition ${isActive ? "bg-blue-800" : "hover:bg-blue-600"
                  }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Sidebar;
import { useState } from "react";
import { Eye, EyeOff, Hospital } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { login } from "../../Services/authService";

function LoginForm() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {

        const response = await login(formData);

        console.log("Response:", response);

        if(response.success){

            localStorage.setItem(
                "token",
                response.token
            );

            localStorage.setItem(
                "username",
                formData.username
            );

            navigate("/dashboard");
        }

    } catch (err) {

        console.error(err);
        alert("Invalid Username or Password");

    } finally {

        setLoading(false);

    }
};
    return (
        <div className="bg-white w-96 rounded-xl shadow-2xl p-8">

            <div className="flex flex-col items-center">

                <Hospital size={55} className="text-blue-600" />

                <h1 className="text-3xl font-bold mt-2">
                    HMS Login
                </h1>

                <p className="text-gray-500 text-sm">
                    Hospital Management System
                </p>

            </div>

            <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-5"
            >

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <div className="relative">

                    <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-3"
                    >
                        {showPassword ? <EyeOff /> : <Eye />}
                    </button>

                </div>

                <button
                    className="w-full bg-blue-600 text-white rounded-lg p-3 hover:bg-blue-700"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

            </form>
        </div>
    );
}

export default LoginForm;
import LoginForm from "./LoginForm";

function LoginPage() {
    return (
        <div
            className="min-h-screen bg-cover bg-center flex items-center justify-center"
            style={{
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef')",
            }}
        >
            <div className="absolute inset-0 bg-blue-900/50"></div>

            <div className="relative z-10 ">
                <LoginForm />
            </div>
        </div>
    );
}

export default LoginPage;
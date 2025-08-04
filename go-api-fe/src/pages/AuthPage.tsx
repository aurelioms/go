import { useState } from "react";
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";

type Props = { onLogin: (token: string) => void };

export default function AuthPage({ onLogin }: Props) {
    const [showRegister, setShowRegister] = useState(false);
    const [justRegistered, setJustRegistered] = useState(false);

    return (
        <div className="w-full max-w-md mx-auto bg-white rounded-lg shadow p-8 mt-10">
            {showRegister ? (
                <>
                    <RegisterForm onRegister={() => {
                        setShowRegister(false);
                        setJustRegistered(true);
                    }} />
                    <button
                        className="mt-4 w-full py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
                        onClick={() => setShowRegister(false)}
                    >
                        Back to Login
                    </button>
                </>
            ) : (
                <>
                    {justRegistered && <div className="mb-4 p-2 bg-green-100 text-green-700 rounded">Registration successful! Please log in.</div>}
                    <LoginForm onLogin={onLogin} />
                    <button
                        className="mt-4 w-full py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                        onClick={() => {
                            setShowRegister(true);
                            setJustRegistered(false);
                        }}
                    >
                        Register
                    </button>
                </>
            )}
        </div>
    );
}

import { useState } from "react";
import { register } from "../api";

type Props = { onRegister: () => void };

export default function RegisterForm({ onRegister }: Props) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await register(username, password);
        if (res.success) {
            setSuccess(true);
            setError("");
            onRegister();
        } else {
            setError(res.error || "Registration failed");
            setSuccess(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-md mx-auto bg-gray-50 rounded-xl shadow p-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-700 mb-4">Register</h2>
            {error && <div className="text-red-600 font-medium bg-red-100 rounded px-3 py-2 mb-2">{error}</div>}
            {success && <div className="text-green-700 font-medium bg-green-100 rounded px-3 py-2 mb-2">Registration successful!</div>}
            <div className="flex flex-col gap-4">
                <label className="block">
                    <span className="text-gray-600 font-medium">Username</span>
                    <input
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        placeholder="Username"
                        className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-800 bg-white"
                        required
                    />
                </label>
                <label className="block">
                    <span className="text-gray-600 font-medium">Password</span>
                    <input
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        type="password"
                        placeholder="Password"
                        className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-800 bg-white"
                        required
                    />
                </label>
            </div>
            <div className="flex gap-3 justify-end mt-6">
                <button
                    type="submit"
                    className="px-5 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition font-semibold"
                >
                    Register
                </button>
            </div>
        </form>
    );
}

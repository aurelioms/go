import { useState } from "react";
import { login } from "../api";

type Props = { onLogin: (token: string) => void };

export default function LoginForm({ onLogin }: Props) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await login(username, password);
        if (res.success) {
            console.log("Login successful:", res.data);
            if (res.data?.token) {
                onLogin(res.data.token);
            }
        } else {
            console.error("Login failed:", res.error);
            setError(res.error || "Login failed");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-center mb-2">Login</h2>
            {error && <div className="p-2 bg-red-100 text-red-700 rounded text-center">{error}</div>}
            <input
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Username"
                className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
                value={password}
                onChange={e => setPassword(e.target.value)}
                type="password"
                placeholder="Password"
                className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
                type="submit"
                className="w-full py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            >
                Login
            </button>
        </form>
    );
}

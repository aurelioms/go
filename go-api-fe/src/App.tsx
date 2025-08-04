import { useState } from "react";
import AuthPage from "./pages/AuthPage";
import ItemsPage from "./pages/ItemsPage";



function App() {
  const [token, setToken] = useState<string | null>(null);

  const handleLogout = () => setToken(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
      {!token ? (
        <AuthPage onLogin={setToken} />
      ) : (
        <ItemsPage token={token} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
